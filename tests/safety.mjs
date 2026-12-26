import assert from 'node:assert/strict';
import {lstat, readFile, readdir} from 'node:fs/promises';
import {join} from 'node:path';
import {sourceFits, sourceLimit, trimDiagnostic, diagnosticLimit, limitStyleReport, styleReportLimit} from '../dist/input-limits.mjs';
import {runCase} from '../dist/compiler.mjs';
import {caseTimeout, compileTimeout, loadTimeout} from '../dist/run-timeouts.mjs';

assert.equal(sourceFits('a'.repeat(sourceLimit)), true);
assert.equal(sourceFits('a'.repeat(sourceLimit + 1)), false);
assert.equal(sourceFits('é'.repeat(sourceLimit / 2 + 1)), false);
assert.equal(sourceFits({}), false);
assert.equal(trimDiagnostic('x'.repeat(diagnosticLimit + 1)).length, diagnosticLimit);
const note = {name: 'NOTE', text: 'x', level: 'Notice', highlights: []};
const error = {name: 'STYLE', text: 'bad format', level: 'Error', highlights: [{lineno: 3, column: 1}]};
const diagnostics = limitStyleReport([error, {...error, name: 'INVALID_HEADER'}, ...Array(styleReportLimit).fill(note)]);
assert.equal(diagnostics.length, styleReportLimit);
assert.deepEqual(diagnostics[0], error);
assert.equal(diagnostics.some(item => item.name === 'INVALID_HEADER'), false);
assert.deepEqual([loadTimeout, compileTimeout, caseTimeout], [60000, 22000, 2400]);

// Unit-level capability checks use metadata stubs, not executable guest modules.
const exercise = {id: 'fixture', cases: [{args: [], expected: '', target: 'stdout'}]};
const imports = WebAssembly.Module.imports;
const instantiate = WebAssembly.instantiate;
try {
  for (const entry of [
    {module: 'wasi_snapshot_preview1', name: 'path_open', kind: 'function'},
    {module: 'wasi_snapshot_preview1', name: 'sock_recv', kind: 'function'},
    {module: 'env', name: 'fetch', kind: 'function'},
    {module: 'wasi_snapshot_preview1', name: 'fd_write', kind: 'memory'},
  ]) {
    WebAssembly.Module.imports = () => [entry];
    WebAssembly.instantiate = () => assert.fail('Unsupported capability reached instantiation');
    const result = await runCase({}, exercise, 0);
    assert.equal(result.passed, false);
    assert.equal(result.error.key, 'unsupportedOperation');
  }
} finally {
  WebAssembly.Module.imports = imports;
  WebAssembly.instantiate = instantiate;
}

const replies = [];
globalThis.self = {postMessage: value => replies.push(value)};
await import('../dist/compiler-worker.mjs');
await self.onmessage({data: null});
await self.onmessage({data: {id: 'full_pairs', code: '', indexes: [0, 0]}});
await self.onmessage({data: {id: 'full_pairs', code: ' '.repeat(sourceLimit + 1), indexes: [0]}});
assert.deepEqual(replies.map(reply => reply.key), ['invalidRun', 'invalidRun', 'sourceLimit']);
await import('../dist/norm-worker.mjs');
await self.onmessage({data: null});
await self.onmessage({data: {id: 1, filename: 'full_pairs.c', source: ' '.repeat(sourceLimit + 1)}});
assert.deepEqual(replies.at(-1), {id: 1, unavailable: true});

const app = await readFile('dist/app.mjs', 'utf8');
assert.match(app, /item\.textContent = value/);
assert.doesNotMatch(app, /\b(?:innerHTML|outerHTML|insertAdjacentHTML)\b/);
const html = await readFile('dist/index.html', 'utf8');
assert.match(html, /script-src 'self'/);
assert.match(html, /worker-src 'self'/);
assert.doesNotMatch(html, /script-src[^;]*unsafe/);

async function verifyPublicTree(directory) {
  for (const entry of await readdir(directory)) {
    const path = join(directory, entry);
    const stat = await lstat(path);
    assert.ok(!stat.isSymbolicLink() && !entry.startsWith('.'), path);
    if (stat.isDirectory()) await verifyPublicTree(path);
    else if (path !== join('dist', '_headers')) assert.match(entry, /\.(?:mjs|js|html|css|svg|ttf|gz|tar|json|md|txt|wasm|whl|zip)$|(?:^LICENSE$|LICENSE|notice|COPYING|COPYRIGHT)/i, path);
  }
}
await verifyPublicTree('dist');
if (process.argv.includes("--source-only")) { console.log("Worker, input, WASI, CSP and DOM checks passed."); process.exit(0); }
for (const asset of [
  'vendor/c-editor.mjs', 'vendor/toolchain-21/bundle.mjs', 'vendor/toolchain-21/llvm.core.wasm.gz',
  'vendor/norm-runtime/pyodide.asm.wasm', 'vendor/norm-runtime/python_stdlib.zip',
  'vendor/norm-runtime/norminette-3.3.60-py3-none-any.whl', 'LICENSE', 'THIRD_PARTY_NOTICES.md',
]) assert.ok((await lstat(join('dist', asset))).size > 100, asset);
console.log('Source, diagnostics, worker messages, WASI permissions, CSP and Pages artifact checks passed.');
