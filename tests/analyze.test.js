import test from 'node:test';
import assert from 'node:assert/strict';
import {analyzeSource, readWorkspace, MAX_SOURCE} from '../src/utils/analyzeSource.js';

test('parses source and counts nested functions without running code',()=>{
 const sentinel=globalThis.__CATALYST_TEST_SENTINEL;
 const result=analyzeSource("import x from 'some-module'; function a(){ const b=()=>{globalThis.__CATALYST_TEST_SENTINEL='executed'}; }",'javascript');
 assert.equal(result.ok,true);assert.equal(result.functions,2);assert.equal(result.imports,1);assert.equal(globalThis.__CATALYST_TEST_SENTINEL,sentinel);
});
test('reports syntax error',()=>{ const result=analyzeSource('const =','javascript');assert.equal(result.ok,false);assert.equal(result.line,1); });
test('supports TypeScript and JSON',()=>{assert.equal(analyzeSource('const x: number = 1','typescript').ok,true);assert.equal(analyzeSource('{"x":1}','json').ok,true);assert.equal(analyzeSource('{','json').ok,false);});
test('bounds source',()=>{assert.equal(analyzeSource('x'.repeat(MAX_SOURCE+1),'text').ok,false);});
test('ignores corrupt storage and strips bad tasks',()=>{const fallback={code:'',fileName:'',language:'text',tasks:[]};assert.equal(readWorkspace({getItem:()=>'{bad'},'k',fallback),fallback);const payload={...fallback,tasks:[{id:'1',title:'yes',done:false},{id:4,title:'bad',done:false}]};assert.equal(readWorkspace({getItem:()=>JSON.stringify(payload)},'k',fallback).tasks.length,1)});

import { parseBackup, loadLocal } from '../src/utils/analyzeSource.js';
const session = {fileName:'one.ts',language:'typescript',code:'const a: number = 1',tasks:[{id:'a',title:'Review',done:false}]};
test('backup restores only known fields and preserves tasks', () => {
  assert.deepEqual(parseBackup(JSON.stringify({...session,extra:123})),session);
});
test('restore rejects malformed data without silently dropping tasks', () => {
  for (const bad of ['{','null',' '.repeat(1000001),JSON.stringify({...session,tasks:[null]}),
                     JSON.stringify({...session,tasks:[...session.tasks,...session.tasks]})]) {
    assert.throws(()=>parseBackup(bad));
  }
});
test('storage unavailable at startup is recoverable', () => {
  assert.equal(loadLocal('key',session),session);
});
