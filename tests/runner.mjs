import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Worker} from 'node:worker_threads';
import {exercises, exerciseById, levels, topics, tracks} from '../dist/catalog.mjs';
import {caseTimeout, compileTimeout, loadTimeout} from '../dist/run-timeouts.mjs';
import {dictionaries, localeFromBrowser} from '../dist/i18n.mjs';

const runner = new URL('../dist/compiler-worker.mjs', import.meta.url);
const adapter = new URL('data:text/javascript,' + encodeURIComponent(`
  import {parentPort, workerData} from 'node:worker_threads';
  import {readFile} from 'node:fs/promises';
  globalThis.fetch = async url => new Response(await readFile(url));
  globalThis.self = {postMessage: value => parentPort.postMessage(value)};
  await import(workerData);
  parentPort.on('message', data => self.onmessage({data}));
`));

function run(id, code, indexes) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(adapter, {workerData: runner.href, stdout: true, stderr: true});
    const messages = [];
    let timer;
    function watch(duration, onTimeout) {
      clearTimeout(timer);
      timer = setTimeout(onTimeout, duration);
    }
    const stalled = () => finish(new Error('Worker did not respond: ' + id));
    watch(loadTimeout, stalled);
    worker.stdout.resume();
    worker.stderr.resume();

    function finish(error) {
      clearTimeout(timer);
      worker.terminate();
      if (error) reject(error);
      else resolve(messages);
    }
    worker.on('error', finish);
    worker.on('message', message => {
      messages.push(message);
      if (message.type === 'phase') watch(compileTimeout, stalled);
      if (message.type === 'caseStart') {
        watch(caseTimeout, () => {
          messages.push({type: 'timeout', index: message.index});
          finish();
        });
      }
      if (message.type === 'done' || message.type === 'error') finish();
    });
    worker.postMessage({id, code, indexes});
  });
}

const validateLocale = object => {
  assert.deepEqual(Object.keys(object).sort(), ['en', 'pt-BR']);
  assert.ok(Object.values(object).every(Boolean));
};
assert.equal(exerciseById.size, exercises.length);
assert.deepEqual(levels.map(level => exercises.filter(item => item.level === level).length), [15, 13, 12, 10]);
assert.deepEqual(Object.keys(dictionaries.en).sort(), Object.keys(dictionaries['pt-BR']).sort());
for (const [key, value] of Object.entries(dictionaries.en)) {
  const placeholders = text => [...text.matchAll(/\{\w+\}/g)].map(match => match[0]).sort();
  assert.deepEqual(placeholders(value), placeholders(dictionaries['pt-BR'][key]), key);
}
assert.equal(localeFromBrowser(['pt-PT', 'en-US']), 'pt-BR');
assert.equal(localeFromBrowser(['fr', 'en-US', 'pt-BR']), 'en');
assert.equal(localeFromBrowser(['ja']), 'en');

let caseCount = 0;
for (const exercise of exercises) {
  validateLocale(exercise.text);
  assert.ok(levels.includes(exercise.level));
  assert.ok(exercise.tags.every(tag => Object.hasOwn(topics, tag)));
  for (const locale of Object.values(exercise.text)) {
    assert.ok(locale.title && locale.description && locale.rules.length);
    assert.equal(locale.hints.length, 3);
    assert.ok(locale.steps.length >= 3);
    assert.ok(exercise.trace.length >= 2);
    for (const frame of exercise.trace) {
      assert.ok(locale.steps[frame.step]);
      assert.ok(Object.keys(frame.values).length);
      if (frame.active) {
        const [field, index] = frame.active;
        assert.ok(Array.isArray(frame.values[field]) && index in frame.values[field]);
      }
    }
  }
  const final = exercise.trace.at(-1).values;
  if (exercise.kind === 'program') assert.equal(final.stdout, exercise.cases[0].expected, exercise.id);
  if (typeof final.return === 'number') assert.equal(String(final.return), exercise.cases[0].expected, exercise.id);
  for (const locale of Object.values(exercise.text)) {
    assert.ok(locale.steps.every(Boolean) && locale.hints.every(Boolean), exercise.id);
    assert.ok(Object.values(exercise.validation ?? {}).every(key => key in dictionaries.en), exercise.id);
  }
  for (const test of exercise.cases) {
    validateLocale(test.name);
    assert.equal(typeof test.expected, 'string');
  }
  const code = await readFile(new URL('./solutions/' + exercise.file, import.meta.url), 'utf8');
  if (process.argv.includes("--catalog")) { caseCount += exercise.cases.length; continue; }
  const indexes = exercise.cases.map((_, index) => index);
  const messages = await run(exercise.id, code, indexes);
  assert.equal(messages.at(-1).type, 'done', JSON.stringify(messages.at(-1)));
  const results = messages.filter(message => message.type === 'caseResult');
  assert.equal(results.length, exercise.cases.length);
  for (const {index, result} of results) {
    const expected = exercise.cases[index].expected;
    assert.equal(result.actual, expected, exercise.id + ' case ' + index + ': ' + JSON.stringify(result));
    assert.equal(result.passed, true);
  }
  caseCount += results.length;
  console.log(exercise.id + ': ' + results.length + '/' + exercise.cases.length);
}

for (const track of tracks) {
  validateLocale(track.title);
  validateLocale(track.description);
  assert.equal(track.exercises.length, 3);
  assert.ok(track.exercises.every(id => exerciseById.get(id)?.level === track.level));
}

if (process.argv.includes("--catalog")) { assert.equal(caseCount,205); assert.equal(tracks.length,9); console.log("50 exercises, 205 definitions, 9 tracks and locale parity passed."); process.exit(0); }
const wrong = await run('spare_slots', 'int spare_slots(int capacity, int occupied) { return 0; }', [0, 2]);
const compared = wrong.filter(message => message.type === 'caseResult');
assert.deepEqual(compared.map(message => [message.index, message.result.passed]), [[0, false], [2, true]]);
assert.equal(compared[0].result.actual, '0');

const invalid = await run('spare_slots', 'int spare_slots(int capacity, int occupied) { return ); }', [0]);
assert.equal(invalid.at(-1).key, 'compilationError');
assert.match(invalid.at(-1).detail, /expected expression/);

const exited = await run('lab_ready', 'int main(void) { return 2; }', [0]);
assert.deepEqual(exited.find(message => message.type === 'caseResult').result.error, {key: 'processExit', values: {status: 2}});

const noisy = await run('first_mark', '#include <unistd.h>\nint main(void) { int leftover; write(1,"Q",1); write(2,"note",4); return 0; }', [0]);
assert.match(noisy.find(message => message.type === 'warning').detail, /unused variable/);
assert.deepEqual(noisy.find(message => message.type === 'caseResult').result.terminal,
  {stdout: 'Q', stderr: 'note', exitCode: 0});
const linked = await run('spare_slots', 'int unrelated(void) { return 0; }', [0]);
assert.equal(linked.at(-1).key, 'linkError');
assert.match(linked.at(-1).detail, /spare_slots/);
assert.deepEqual(compared[0].result.terminal, {stdout: '', stderr: '', exitCode: 0});
const program = text => `#include <unistd.h>
int main(void) {
    const char message[] = ${JSON.stringify(text)};
    write(1, message, sizeof(message) - 1);
    return 0;
}`;
for (const text of ['Lab bench ready', 'Lab bench ready \n', 'Lab bench ready\r\n', '\uFEFFLab bench ready\n']) {
  const messages = await run('lab_ready', program(text), [0]);
  const [{result}] = messages.filter(message => message.type === 'caseResult');
  assert.equal(result.actual, text);
  assert.equal(result.passed, false);
  assert.equal(result.error, null);
}

const badCall = await run('lab_ready', '#include <stdio.h>\nint main(void) { puts("Lab bench ready"); }', [0]);
assert.equal(badCall.at(-1).key, 'forbiddenCalls');
assert.match(badCall.at(-1).values.names, /puts/);
const wrongSignature = await run('spare_slots', 'long spare_slots(int capacity, int occupied) { return 0; }', [0]);
assert.equal(wrongSignature.at(-1).key, 'compilationError');
assert.match(wrongSignature.at(-1).detail, /conflicting types/);

const loop = await run('lab_ready', 'int main(void) { for (;;) {} }', [0]);
assert.deepEqual(loop.at(-1), {type: 'timeout', index: 0});

function getResult(messages) {
  return messages.find(message => message.type === 'caseResult').result;
}
const trap = getResult(await run('spare_slots',
  'int spare_slots(int a, int b) { volatile int zero = 0; return a / zero; }', [0]));
assert.equal(trap.error.key, 'runtimeError');
assert.match(trap.error.detail, /divide by zero/i);
assert.equal(trap.passed, false);

const badBuffer = getResult(await run('copy_initial_word',
  'void copy_initial_word(char *dest, const char *src) { dest[0] = src[0]; dest[1] = src[1]; dest[2] = 0; dest[7] = 0; }', [0]));
assert.equal(badBuffer.error.key, 'changedGuard');
assert.equal(badBuffer.passed, false);
const noTerminator = getResult(await run('copy_initial_word',
  'void copy_initial_word(char *dest, const char *src) { dest[0] = src[0]; dest[1] = src[1]; }', [0]));
assert.equal(noTerminator.error.key, 'missingTerminator');
assert.equal(noTerminator.passed, false);
const changedList = getResult(await run('list_first_negative', `#include "log_entry.h"
int list_first_negative(const struct log_entry *head) {
    ((struct log_entry *)head)->next = 0;
    return 2;
}`, [0]));
assert.equal(changedList.error.key, 'changedList');
assert.equal(changedList.passed, false);
const noAllocation = getResult(await run('copy_after_colon',
  'char *copy_after_colon(const char *src) { return 0; }', [1]));
assert.equal(noAllocation.passed, false);

const largeOutput = getResult(await run('lab_ready', `#include <unistd.h>
int main(void) {
    for (int i = 0; i < 17000; i++) write(1, "x", 1);
    return 0;
}`, [0]));
assert.equal(largeOutput.error.key, 'outputLimit');
assert.equal(largeOutput.terminal.stdout.length, 16384);
assert.equal(largeOutput.passed, false);
const recursive = await run('spare_slots', `int spare_slots(int capacity, int occupied) {
    volatile int keep = capacity;
    return spare_slots(keep + 1, occupied) + keep;
}`, [0]);
const recursiveResult = recursive.find(message => message.type === 'caseResult')?.result;
assert.ok(recursive.at(-1).type === 'timeout' ||
  (!recursiveResult?.passed && ['runtimeError', 'stackLimit'].includes(recursiveResult?.error?.key)));

const allocation = getResult(await run('copy_after_colon', `#include <stdlib.h>
char *copy_after_colon(const char *src) {
    (void)src;
    char *large = malloc(32 * 1024 * 1024);
    if (!large) return NULL;
    large[0] = 'x';
    large[1] = 0;
    return large;
}`, [0]));
assert.equal(allocation.actual, 'INVALID');
assert.equal(allocation.passed, false);
const afterLimit = getResult(await run('lab_ready', program('Lab bench ready\n'), [0]));
assert.equal(afterLimit.passed, true);

assert.equal(caseCount, 205);
console.log(`${caseCount} cases; results, whitespace, encoding, compilation, linking, timeout, runtime, memory contracts, library restrictions, traces, tracks and locales checked.`);
