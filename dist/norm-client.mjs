import {sourceFits} from './input-limits.mjs';

// A single lazy worker keeps Python startup and parsing off the editor thread.
let worker;
let previous;
let sequence = 0;
const pending = new Map();

function reset() {
  worker?.terminate();
  worker = null;
  previous = null;
  for (const settle of pending.values()) settle(null);
  pending.clear();
}

export function checkStyle(filename, source) {
  if (previous?.filename === filename && previous.source === source) return previous.result;
  if (!sourceFits(source)) return Promise.resolve(null);
  // A new draft supersedes outstanding analysis without building up a queue.
  if (pending.size) reset();
  try {
    if (!worker) {
      worker = new Worker(new URL('./norm-worker.mjs', import.meta.url), {type: 'module'});
      worker.onmessage = ({data}) => {
        if (data.unavailable) reset();
        else pending.get(data.id)?.(data.diagnostics);
      };
      worker.onerror = reset;
      worker.onmessageerror = reset;
    }
    const id = ++sequence;
    const result = new Promise(resolve => {
      const timer = setTimeout(reset, 25000);
      pending.set(id, diagnostics => {
        pending.delete(id);
        clearTimeout(timer);
        resolve(diagnostics);
      });
    });
    worker.postMessage({id, filename, source});
    previous = {filename, source, result};
    return result;
  } catch {
    reset();
    return Promise.resolve(null);
  }
}
