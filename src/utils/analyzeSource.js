import { parse } from '@babel/parser';

export const MAX_SOURCE = 100_000;
export function analyzeSource(source, language) {
  if (typeof source !== 'string' || source.length > MAX_SOURCE) {
    return { ok:false, message:'Source must contain at most 100,000 characters.', lines:0, characters:0, functions:0, imports:0 };
  }
  const stats = { lines:source.split(/\r?\n/).length, characters:source.length, functions:0, imports:0 };
  try {
    if (language === 'json') {
      const value = JSON.parse(source);
      return { ...stats, ok:true, message:'Valid JSON.', topLevel: Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value };
    }
    if (language !== 'javascript' && language !== 'typescript') {
      return { ...stats, ok:true, message:'Plain-text statistics only; this language is not parsed.' };
    }
    const ast = parse(source, { sourceType:'unambiguous', plugins:language==='typescript'?['typescript','jsx']:['jsx'] });
    const stack = [ast.program];
    while (stack.length) {
      const n=stack.pop();
      if (!n || typeof n !== 'object') continue;
      if (n.type==='ImportDeclaration') stats.imports++;
      if (['FunctionDeclaration','FunctionExpression','ArrowFunctionExpression','ClassMethod','ObjectMethod'].includes(n.type)) stats.functions++;
      for (const [key,value] of Object.entries(n)) {
        if (['loc','start','end','extra','comments','tokens'].includes(key)) continue;
        if (Array.isArray(value)) { for (const item of value) if (item && typeof item.type==='string') stack.push(item); }
        else if (value && typeof value.type==='string') stack.push(value);
      }
    }
    return { ...stats, ok:true, message:'Syntax valid. No code was executed.' };
  } catch (error) {
    return { ...stats, ok:false, message:String(error.message).slice(0,300), line:error.loc?.line ?? null, column:error.loc?.column ?? null };
  }
}

export function readWorkspace(storage, key, fallback) {
  try {
    const data=JSON.parse(storage.getItem(key));
    if (!data || typeof data !== 'object' || typeof data.code !== 'string' || data.code.length > MAX_SOURCE ||
        typeof data.fileName !== 'string' || data.fileName.length > 120 ||
        !['javascript','typescript','json','text'].includes(data.language) || !Array.isArray(data.tasks)) return fallback;
    return { ...fallback, ...data, tasks:data.tasks.filter(t=>t && typeof t.id==='string' && typeof t.title==='string' && t.title.length<=160 && typeof t.done==='boolean').slice(0,80) };
  } catch { return fallback; }
}

// Backups are untrusted. Only restore fields supported by this workspace version.
export function parseBackup(text) {
  if (typeof text !== 'string' || text.length > 1_000_000) throw Error('Backup exceeds the size limit.');
  let raw;
  try { raw = JSON.parse(text); } catch { throw Error('Choose a valid workspace JSON file.'); }
  const data = readWorkspace({getItem: () => text}, '', null);
  if (!data || data.tasks.length !== raw.tasks.length) throw Error('Invalid workspace or task data.');
  const ids = new Set();
  const tasks = data.tasks.map(({id, title, done}) => {
    if (!id || id.length > 120 || ids.has(id) || !title.trim()) throw Error('Invalid or duplicate task.');
    ids.add(id);
    return {id, title, done};
  });
  return {fileName: data.fileName, language: data.language, code: data.code, tasks};
}

export function loadLocal(key, fallback) {
  try { return readWorkspace(window.localStorage, key, fallback); }
  catch { return fallback; }
}
