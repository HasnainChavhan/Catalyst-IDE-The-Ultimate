import React, { useEffect, useRef, useState } from 'react';
import { analyzeSource, loadLocal, parseBackup, MAX_SOURCE } from './utils/analyzeSource';
import './workspace.css';
const KEY='catalyst-workspace-v1';
const INITIAL={fileName:'example.js',language:'javascript',code:'// A simple data transformation\nconst orders = [{ total: 125 }, { total: 80 }];\n\nexport function sumOrders(records) {\n  return records.reduce((sum, order) => sum + order.total, 0);\n}\n\nconsole.log(sumOrders(orders));',tasks:[]};
const ext={javascript:'js',typescript:'ts',json:'json',text:'txt'};
function download(data,name,type='text/plain'){
 const url=URL.createObjectURL(new Blob([data],{type}));
 const a=document.createElement('a'); a.href=url; a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export default function Workspace(){
 const [workspace,setWorkspace]=useState(()=>loadLocal(KEY, INITIAL));
 const [status,setStatus]=useState('Ready');
 const [result,setResult]=useState(null);
 const [task,setTask]=useState('');
 const [notice,setNotice]=useState('');
 const input=useRef(null);
 const backup=useRef(null);
 async function restore(event) {
   const control = event.currentTarget;
   const file = control.files?.[0];
   if (!file) return;
   try {
     if (file.size > 1_000_000) throw Error('Backup exceeds the size limit.');
     const restored = parseBackup(await file.text());
     if (!window.confirm('Replace the current source and tasks with ' + restored.fileName + ' and ' + restored.tasks.length + ' tasks?')) return;
     setWorkspace(restored);
     setResult(null);
     setTask('');
     setNotice('Workspace restored locally.');
   } catch (error) {
     setNotice(error.message);
   } finally {
     control.value = '';
   }
 }
 const {code,fileName,language,tasks}=workspace;
 const change=(patch)=>{setWorkspace(v=>({...v,...patch}));setResult(null)};
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(workspace));setStatus('Saved locally')}catch{setStatus('Storage unavailable; export to preserve changes')}},[workspace]);
 const analyze=()=>{setResult(analyzeSource(code,language));setNotice('')};
 const addTask=e=>{e.preventDefault();if(!task.trim()||tasks.length>=80)return;const id=globalThis.crypto?.randomUUID?.()||String(Date.now());setWorkspace(v=>({...v,tasks:[...v.tasks,{id,title:task.trim().slice(0,160),done:false}]}));setTask('')};
 const importCode=async e=>{const f=e.target.files?.[0];if(!f)return;try{if(f.size>MAX_SOURCE*3)throw Error('File exceeds size limit.');const value=await f.text();if(value.length>MAX_SOURCE)throw Error('File exceeds character limit.');const suffix=f.name.split('.').pop().toLowerCase();const lang=({js:'javascript',jsx:'javascript',ts:'typescript',tsx:'typescript',json:'json'})[suffix]||'text';change({code:value,fileName:f.name.slice(0,120),language:lang});setNotice('Imported locally.');}catch(err){setNotice(err.message)}finally{input.current.value=''}};
 function keyboard(e){if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();analyze()}}
 const name=fileName.trim()||('source.'+ext[language]);
 return <div className="workspace" onKeyDown={keyboard}>
  <header className="catalyst-header"><div className="brand"><span className="mark">C</span><div><strong>Catalyst IDE</strong><small>Developer workspace</small></div></div><nav><a href="https://github.com/HasnainChavhan/catalyst-ide">Source</a><a href="https://hasnainchavhan.github.io/">Portfolio</a></nav></header>
  <main className="workspace-main">
  <section className="intro"><div><h1>Work with source code</h1><p>Inspect syntax, organize tasks and export files. All work stays in this browser; source is never executed.</p></div><span className="status" role="status">{status}</span></section>
  <div className="layout"><section className="editor-card"><div className="card-head"><div><h2>Source editor</h2><p>JavaScript, TypeScript, JSON or plain text</p></div><button className="secondary" onClick={()=>input.current?.click()}>Import file</button><input type="file" ref={input} accept=".js,.jsx,.ts,.tsx,.json,.txt,.py,.html,.css" hidden onChange={importCode}/></div>
  <div className="controls"><label>Filename<input value={fileName} maxLength={120} onChange={e=>change({fileName:e.target.value})}/></label><label>Language<select value={language} onChange={e=>change({language:e.target.value})}><option value="javascript">JavaScript</option><option value="typescript">TypeScript</option><option value="json">JSON</option><option value="text">Plain text</option></select></label></div>
  <label className="sr-only" htmlFor="source">Source code</label><textarea id="source" className="editor" spellCheck={false} value={code} maxLength={MAX_SOURCE} onChange={e=>change({code:e.target.value})}></textarea>
  <div className="editor-footer"><span>{code.split(/\r?\n/).length} lines · {code.length.toLocaleString()} characters</span><div><input type="file" ref={backup} hidden accept=".json" onChange={restore}/><button className="secondary" onClick={()=>backup.current?.click()}>Restore workspace</button><button className="secondary" onClick={()=>download(code,name)}>Export file</button><button className="primary" onClick={analyze}>Analyze source</button></div></div>
  {notice&&<p role="status" className="notice">{notice}</p>}
  </section>
  <aside><section className="analysis-card"><div className="card-head"><div><h2>Analysis results</h2><p>Static parsing · no execution</p></div></div>
   {result?<><div role="status" className={result.ok?'result good':'result bad'}><strong>{result.ok?'Analysis complete':'Syntax error'}</strong><span>{result.message}</span></div><div className="metric-grid"><div><small>Lines</small><b>{result.lines}</b></div><div><small>Characters</small><b>{result.characters}</b></div><div><small>Functions</small><b>{result.functions}</b></div><div><small>Imports</small><b>{result.imports}</b></div></div>{result.line&&<p className="muted">Line {result.line}, column {result.column}</p>}</>:<div className="empty">Analyze your source to inspect syntax and structure.</div>}
  </section>
  <section className="task-card"><div className="card-head"><div><h2>Tasks</h2><p>{tasks.filter(t=>t.done).length} of {tasks.length} complete</p></div><button className="secondary" onClick={()=>download(JSON.stringify(workspace,null,2),'catalyst-workspace.json','application/json')}>Export workspace</button></div>
  <form onSubmit={addTask} className="task-form"><label className="sr-only" htmlFor="task">New task</label><input id="task" placeholder="Add a development task" maxLength={160} value={task} onChange={e=>setTask(e.target.value)}/><button className="primary" disabled={!task.trim()||tasks.length>=80}>Add</button></form>
  {tasks.length===0?<p className="empty">No tasks yet.</p>:<ul>{tasks.map(t=><li key={t.id}><label><input type="checkbox" checked={t.done} onChange={()=>setWorkspace(v=>({...v,tasks:v.tasks.map(x=>x.id===t.id?{...x,done:!x.done}:x)}))}/><span className={t.done?'done':''}>{t.title}</span></label><button aria-label={'Remove '+t.title} className="remove" onClick={()=>setWorkspace(v=>({...v,tasks:v.tasks.filter(x=>x.id!==t.id)}))}>Remove</button></li>)}</ul>}
  </section></aside></div><footer>Local storage is browser-specific. Export important work. Do not paste confidential code on a shared device.</footer></main>
 </div>
}