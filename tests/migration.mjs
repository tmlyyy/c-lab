import assert from 'node:assert/strict';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {readAsset} from '../dist/assets.mjs';
import {checkIR,createCompiler,runCase} from '../dist/compiler.mjs';
import {exerciseById} from '../dist/catalog.mjs';
const raw = Buffer.from('pinned-data');
const pins = {sample:[raw.length,createHash('sha256').update(raw).digest('hex'),100]};
const old = globalThis.fetch;
try {
  const test = bytes => {
    globalThis.fetch = async (_,opts) => {
      assert.equal(opts.mode,'same-origin');
      assert.equal(opts.redirect,'error');
      assert.equal(opts.credentials,'omit');
      return new Response(bytes);
    };
    return readAsset('sample',pins);
  };
  assert.deepEqual(Buffer.from(await test(gzipSync(raw))),raw);
  await assert.rejects(test(Buffer.alloc(101)),/Archive too large/);
  await assert.rejects(test(gzipSync(Buffer.alloc(500))),/Asset too large/);
  await assert.rejects(test(gzipSync(raw.subarray(1))),/Incomplete/);
  await assert.rejects(test(gzipSync(Buffer.alloc(raw.length))),/checksum/);
  await assert.rejects(test(new Uint8Array(2)));
  await assert.rejects(readAsset('../unknown',pins),/Unknown/);
} finally { globalThis.fetch=old; }

const e = exerciseById.get('spare_slots');
checkIR('declare void @llvm.memcpy.p0.p0.i32(ptr, ptr, i32, i1)',e);
for (const symbol of ['puts','"puts"','system']) {
  assert.throws(()=>checkIR('declare i32 @'+symbol+'(ptr)',e),{key:'forbiddenCalls'});
}
for (const name of ['main','__original_main','__main_void','__main_argc_argv'])
  assert.throws(()=>checkIR('define i32 @'+name+'() {',e),{key:'extraMain'});
const warnings=[];
const c=createCompiler(null,x=>warnings.push(x));
const encode=s=>new TextEncoder().encode(s);
const invoke=fn=>c.compile(e,'int spare_slots(int x,int y){return x-y;}',fn);
await assert.rejects(invoke(async(args,files,opts)=>{
  assert.ok(files['signature.h'].includes(e.signature));
  assert.ok(args.includes('-include'));
  opts.stderr(encode('error: conflicting types\n'+'a'.repeat(30000)));
  throw Error();
}),err=>err.key==='compilationError'&&err.detail.startsWith('error: conflicting types')&&err.detail.length===16384);
let calls=0;
await assert.rejects(invoke(async()=>{calls++;return {'candidate.ll':'declare i32 @puts(ptr)'};}),{key:'forbiddenCalls'});
assert.equal(calls,1);
const ir=encode('define i32 @spare_slots(i32, i32) {');
await invoke(async(args,files,opts)=>{
  if(args.includes('-emit-llvm')){
    opts.stderr(encode('warning: unused variable\n'));
    return {'candidate.ll':ir};
  }
  assert.equal(files['candidate.ll'],ir);
  assert.ok(!files[e.file] && files['harness.c']);
  assert.ok(args.includes('-Wl,--max-memory=16777216'));
  assert.ok(args.includes('-Wl,-z,stack-size=262144'));
  return {program:Uint8Array.of(0,97,115,109,1,0,0,0)};
});
assert.deepEqual(warnings,['warning: unused variable']);
const denied=new WebAssembly.Module(Uint8Array.of(
  0,97,115,109,1,0,0,0,1,4,1,96,0,0,2,13,1,3,101,110,118,5,102,101,116,99,104,0,0));
assert.equal((await runCase(denied,e,0)).error.key,'unsupportedOperation');
console.log('Asset, IR, signature injection, mock compiler diagnostics, link flags and denied Wasm import passed.');
