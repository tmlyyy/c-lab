import {sourceFits, trimDiagnostic} from './input-limits.mjs';
import {CompilationError, RunnerError, createCompiler, runCase} from './compiler.mjs';
import {exerciseById} from './catalog.mjs';

import {readAsset} from './assets.mjs';

let running = false;
self.onmessage = async ({data}) => {
  if (running) return;
  const {id, code, indexes} = data ?? {};
  const exercise = typeof id === 'string' && exerciseById.get(id);
  if (!exercise || !Array.isArray(indexes) || !indexes.length || indexes.length > exercise.cases.length ||
    indexes.some(index => !Number.isInteger(index) || !exercise.cases[index]) ||
    new Set(indexes).size !== indexes.length) {
    self.postMessage({type: 'error', key: 'invalidRun'});
    return;
  }
  if (!sourceFits(code)) {
    self.postMessage({type: 'error', key: 'sourceLimit'});
    return;
  }
  running = true;
  const compiler = createCompiler(readAsset, detail => self.postMessage({type: 'warning', detail}));
  let tools;
  try {
    tools = await compiler.prepare();
  } catch {
    self.postMessage({type: 'error', key: 'compilerFailure', detailKey: 'loadAsset'});
    return;
  }
  self.postMessage({type: 'phase'});
  try {
    const module = await compiler.compile(exercise, code, tools);
    for (const index of indexes) {
      self.postMessage({type: 'caseStart', index});
      const result = await runCase(module, exercise, index);
      self.postMessage({type: 'caseResult', index, result});
    }
    self.postMessage({type: 'done'});
  } catch (error) {
    self.postMessage({
      type: 'error',
      key: error instanceof RunnerError ? error.key : 'runtimeError',
      values: error instanceof RunnerError ? error.values : undefined,
      detail: error instanceof CompilationError ? trimDiagnostic(error.detail) : undefined,
    });
  }
};
