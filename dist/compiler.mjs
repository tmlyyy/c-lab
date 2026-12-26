import {diagnosticLimit} from './input-limits.mjs';


const decoder = new TextDecoder('utf-8', {ignoreBOM: true});
const encoder = new TextEncoder();
const outputLimit = 16384;
export class RunnerError extends Error {
  constructor(key, values = {}, detail = '') {
    super(detail || key);
    this.key = key;
    this.values = values;
    this.detail = detail;
  }
}
export class CompilationError extends RunnerError {}

export function checkIR(ir, exercise) {
  const forbidden = new Set();
  for (const line of ir.split('\n')) {
    if (!/^(declare|define)\b/.test(line)) continue;
    const match = line.match(/@(?:"([^"]+)"|([\w.$-]+))\(/);
    if (!match) throw new CompilationError('compilationError');
    const name = match[1] ?? match[2];
    if (line.startsWith('declare') && !name.startsWith('llvm.') && !exercise.allowed.includes(name))
      forbidden.add(name);
    if (line.startsWith('define') && exercise.signature &&
        ['main','__original_main','__main_argc_argv','__main_void'].includes(name))
      throw new CompilationError('extraMain');
  }
  if (forbidden.size)
    throw new CompilationError('forbiddenCalls', {names: [...forbidden].join(', ').slice(0, diagnosticLimit)});
}

export function createCompiler(readBuffer, onWarning = () => {}) {
  async function prepare() {
    const {loadLLVM} = await import('./llvm.mjs');
    return loadLLVM(readBuffer);
  }

  async function compile(exercise, source, clang, headerSource = exercise.header) {
    const filename = exercise.file;
    const files = {[filename]: source};
    if (exercise.headerName) files[exercise.headerName] = headerSource;
    let input = filename;
    const flags = ['-D_POSIX_C_SOURCE=200809L', '-std=c11', '-ferror-limit=8',
      '-Wunused-variable', '-fno-builtin', '-Werror=implicit-function-declaration',
      '-Werror=incompatible-pointer-types', '-Werror=int-conversion', '-fno-color-diagnostics'];
    if (exercise.signature && exercise.header) {
      input = 'candidate_with_signature.c';
      files[input] = '#include "' + filename + '"\n' + exercise.signature + ';\n';
    } else if (exercise.signature) {
      files['signature.h'] = (exercise.signature.includes('size_t') ? '#include <stddef.h>\n' : '') +
        exercise.signature + ';\n';
      flags.push('-include', 'signature.h');
    }
    async function invoke(args, tree, key) {
      const stream = new TextDecoder();
      let detail = '';
      function capture(bytes) {
        if (detail.length < diagnosticLimit)
          detail += stream.decode(bytes ?? undefined, {stream: !!bytes}).slice(0, diagnosticLimit-detail.length);
      }
      try {
        const result = await clang(args, tree, {stderr: capture, stdout: () => {}, decodeASCII: false});
        if (/warning:/.test(detail)) onWarning(detail.trimEnd());
        return result;
      } catch (error) {
        throw new CompilationError(key, Number.isInteger(error.code) ? {status:error.code} : {}, detail.trim());
      }
    }
    const candidate = await invoke([...flags, '-S', '-emit-llvm', input, '-o', 'candidate.ll'],
      files, 'compilationError');
    const ir = candidate['candidate.ll'];
    checkIR(typeof ir === 'string' ? ir : decoder.decode(ir), exercise);
    // Link only the inspected IR. The harness uses the canonical exercise header.
    const linkFiles = {'candidate.ll': ir};
    const args = ['candidate.ll'];
    if (exercise.signature) {
      if (exercise.headerName) linkFiles[exercise.headerName] = exercise.header;
      linkFiles['harness.c'] = makeHarness(exercise);
      args.push('harness.c');
    }
    const {program} = await invoke([...args, '-Wl,-z,stack-size=262144',
      '-Wl,--max-memory=16777216', '-o', 'program'], linkFiles, 'linkError');
    return WebAssembly.compile(program);
  }
  return {prepare, compile};
}

function makeHarness(exercise) {
  const code = exercise.cases.map(({body}, index) => (
    `case ${index}: { ${body} break; }`
  )).join('\n');
  const header = exercise.headerName ? '#include "' + exercise.headerName + '"' : (exercise.header ?? '');
  return `#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <string.h>
${header}
${exercise.signature};
static void lab_text(const char *s)
{
    if (!s) s = "NULL";
    unsigned i = 0;
    while (i < 4096 && s[i]) ++i;
    write(3, s, i);
}
static void lab_bounded_text(const char *s, size_t size)
{
    size_t i = 0;
    while (i < size && s[i]) ++i;
    if (i < size) write(3, s, i);
    else lab_text("!missing-terminator");
}
static void lab_number(long long n) { char text[32]; snprintf(text, sizeof(text), "%lld", n); lab_text(text); }
static void lab_ints(const int *values, unsigned size)
{
    if (!values) { lab_text("NULL"); return; }
    lab_text("[");
    for (unsigned i = 0; i < size; ++i) {
        if (i) lab_text(", ");
        lab_number(values[i]);
    }
    lab_text("]");
}
int main(int ac, char **av)
{
    if (ac != 2) return 1;
    switch (atoi(av[1])) {
        ${code}
    }
    return 0;
}
`;
}

class Exit extends Error {
  constructor(code) {
    super();
    this.code = code;
  }
}

export async function runCase(module, exercise, index) {
  const test = exercise.cases[index];
  const args = ['./' + exercise.id, ...(exercise.signature ? [String(index)] : test.args)];
  const encoded = args.map(value => encoder.encode(value + '\0'));
  const captured = [null, [], [], []];
  let size = 0;
  let instance;
  const memory = () => instance.exports.memory.buffer;
  const store = (pointer, value) => new DataView(memory()).setUint32(pointer, value, true);
  const wasi = {
    args_sizes_get(count, bytes) {
      store(count, encoded.length);
      store(bytes, encoded.reduce((total, arg) => total + arg.length, 0));
      return 0;
    },
    args_get(pointers, buffer) {
      for (const arg of encoded) {
        store(pointers, buffer);
        new Uint8Array(memory(), buffer, arg.length).set(arg);
        pointers += 4;
        buffer += arg.length;
      }
      return 0;
    },
    environ_sizes_get(count, bytes) {
      store(count, 0);
      store(bytes, 0);
      return 0;
    },
    environ_get() { return 0; },
    fd_prestat_get() { return 8; },
    fd_prestat_dir_name() { return 8; },
    fd_write(fd, vectors, count, written) {
      if (fd !== 1 && fd !== 2 && !(fd === 3 && exercise.signature)) return 8;
      const view = new DataView(memory());
      let total = 0;
      for (let i = 0; i < count; i++) {
        const offset = vectors + i * 8;
        const address = view.getUint32(offset, true);
        const length = view.getUint32(offset + 4, true);
        if (size + total + length > outputLimit) {
          throw new RunnerError('outputLimit');
        }
        for (const byte of new Uint8Array(memory(), address, length)) captured[fd].push(byte);
        total += length;
      }
      size += total;
      store(written, total);
      return 0;
    },
    fd_fdstat_get(fd, pointer) {
      if (fd < 0 || fd > 2) return 8;
      const stat = new Uint8Array(memory(), pointer, 24);
      stat.fill(0);
      stat[0] = 2;
      return 0;
    },
    fd_close(fd) { return fd >= 0 && fd <= 2 ? 0 : 8; },
    fd_seek() { return 70; },
    proc_exit(code) { throw new Exit(code); },
  };

  let error = null;
  let exitCode = null;
  try {
    const namespaces = {wasi_snapshot_preview1: wasi};
    for (const entry of WebAssembly.Module.imports(module)) {
      if (entry.kind !== 'function' || entry.module !== 'wasi_snapshot_preview1' ||
          !Object.hasOwn(wasi, entry.name)) {
        throw new RunnerError('unsupportedOperation', {}, entry.name);
      }
    }
    instance = await WebAssembly.instantiate(module, namespaces);
    instance.exports._start();
    exitCode = 0;
  } catch (cause) {
    if (cause instanceof Exit) {
      exitCode = cause.code;
      if (cause.code !== 0) error = {key: 'processExit', values: {status: cause.code}};
    } else if (cause instanceof RangeError && /stack/i.test(cause.message)) {
      error = {key: 'stackLimit'};
    } else if (cause instanceof WebAssembly.RuntimeError) {
      error = {key: 'runtimeError', detail: cause.message};
    } else {
      error = {key: cause instanceof RunnerError ? cause.key : 'runtimeError', detail: cause.detail};
    }
  }

  const stream = fd => decoder.decode(Uint8Array.from(captured[fd]));
  const terminal = {stdout: stream(1), stderr: stream(2), exitCode};
  const observed = captured[test.target === 'stdout' ? 1 : 3];
  const actual = test.target === 'stdout' ? terminal.stdout : stream(3);
  const expected = encoder.encode(test.expected);
  const matches = observed.length === expected.length && observed.every((byte, index) => byte === expected[index]);
  const validation = exercise.validation && Object.hasOwn(exercise.validation, actual) ? exercise.validation[actual] : null;
  if (validation && !error) return {terminal, actual: null, error: {key: validation}, passed: false};
  return {terminal, actual, error, passed: !error && matches};
}
