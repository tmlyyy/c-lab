import {limitStyleReport, sourceFits} from './input-limits.mjs';
import {exerciseById} from './catalog.mjs';
import {createNormEngine} from './norm-engine.mjs';

let engine;
let running = false;
const filenames = new Set([...exerciseById.values()].map(exercise => exercise.file));
self.onmessage = async ({data}) => {
  const {id, filename, source} = data ?? {};
  if (!Number.isSafeInteger(id)) return;
  if (running || !filenames.has(filename) || !sourceFits(source)) {
    self.postMessage({id, unavailable: true});
    return;
  }
  running = true;
  try {
    engine ??= createNormEngine(async () => {
      const response = await fetch(new URL('./vendor/norm-runtime/norminette-3.3.60-py3-none-any.whl', import.meta.url));
      if (!response.ok) throw new Error('Norminette wheel unavailable');
      return response.arrayBuffer();
    });
    const check = await engine;
    const diagnostics = limitStyleReport(check(filename, source));
    self.postMessage({id, diagnostics});
  } catch {
    self.postMessage({id, unavailable: true});
  } finally {
    running = false;
  }
};
