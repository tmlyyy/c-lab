import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {readAsset} from '../dist/assets.mjs';
import {pins} from '../dist/vendor/toolchain-21/bundle.mjs';
const original = globalThis.fetch;
try {
  globalThis.fetch = async url => new Response(await readFile(url));
  const qualified = Object.fromEntries(Object.entries(pins).map(([n,p])=>['toolchain-21/'+n,p]));
  for (const name of Object.keys(qualified)) {
    const data = await readAsset(name,qualified);
    if (name.endsWith('llvm.core.wasm')) {
      assert.ok(WebAssembly.validate(data));
      const bytes = new Uint8Array(data);
      let i=8;
      while(i<bytes.length) {
        const id=bytes[i++];
        let n=0,shift=0;
        do { n+=(bytes[i]&127)*2**shift; shift+=7; } while(bytes[i++]&128);
        if (id===5) {
          assert.equal(Buffer.from(bytes.slice(i,i+n)).toString('hex'),'01018f02809000');
          break;
        }
        i+=n;
      }
      assert.ok(i<bytes.length);
    }
  }
} finally {globalThis.fetch=original;}
const {createCompiler, runCase} = await import('../dist/compiler.mjs');
const {exerciseById} = await import('../dist/catalog.mjs');
globalThis.fetch = async url => new Response(await readFile(url));
try {
  const compiler = createCompiler(readAsset);
  const exercise = exerciseById.get('lab_ready');
  const module = await compiler.compile(exercise, await readFile('tests/solutions/lab_ready.c', 'utf8'), await compiler.prepare());
  const imports = Object.create(null);
  for (const entry of WebAssembly.Module.imports(module)) {
    assert.equal(entry.kind, 'function');
    (imports[entry.module] ??= Object.create(null))[entry.name] = () => 0;
  }
  const {exports: {memory}} = await WebAssembly.instantiate(module, imports);
  memory.grow(256 - memory.buffer.byteLength / 65536);
  assert.equal(memory.buffer.byteLength, 16 * 1024 ** 2);
  assert.throws(() => memory.grow(1), RangeError);
  assert.equal((await runCase(module, exercise, 0)).passed, true);
  // Minimal inert Wasm module importing one forbidden function without calling it.
  const denied = new WebAssembly.Module(Uint8Array.of(
    0,97,115,109,1,0,0,0, 1,4,1,96,0,0, 2,13,1,3,101,110,118,5,102,101,116,99,104,0,0
  ));
  assert.equal((await runCase(denied, exercise, 0)).error.key, 'unsupportedOperation');
} finally {
  globalThis.fetch = original;
}
console.log('Guest 16 MiB limit and denied Wasm import verified.');

