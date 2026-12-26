import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {exercises} from '../dist/catalog.mjs';
import {statements} from '../dist/lessons/statements.mjs';
import {pseudocode, walkthrough} from '../dist/lessons/guide-content.mjs';
import {pilotGuides} from '../dist/lessons/guide-pilot.mjs';

// v1.0.0 progress keys, harnesses, argument order and expected results.
const catalog = exercises.map(({id, cases}) => [id, cases]);
assert.equal(createHash('sha256').update(JSON.stringify(catalog)).digest('hex'), '8628c814364fe112b971898d99e6f00bf1a9a0f32bf0b65b141486706c15e13a');
assert.deepEqual(Object.keys(statements).sort(), exercises.map(e => e.id).sort());

for (const exercise of exercises) {
  const {id, text, signature, trace, cases} = exercise;
  const guide = pilotGuides[id];
  const frames = guide?.steps ?? walkthrough(exercise);
  for (const locale of ['pt-BR', 'en']) {
    const {objective, parameters, result} = statements[id][locale];
    const pseudo = (guide?.pseudocode ?? pseudocode[id])[locale];
    const parts = [objective, parameters, result, pseudo, ...text[locale].rules,
      ...text[locale].hints, ...frames.map(frame => frame.text[locale])];
    assert.ok(parts.every(s => s?.trim() && !/undefined|NaN/.test(s)), id);
    if (signature) {
      for (const param of signature.split('(')[1].slice(0, -1).split(',')) {
        const name = param.match(/\w+$/)[0];
        assert.ok(parameters.includes(name), id + ' ' + name);
      }
    }
  }
  // The last frame can show a pointer or a buffer instead of a scalar.
  const v = trace.at(-1).values;
  let actual = v.stdout ?? (typeof v.return === 'number' ? v.return :
    v.copy ?? v.dest ?? v.out ?? v['*reading'] ?? v.values ?? v.text);
  if (Array.isArray(actual)) {
    actual = actual.at(-1) === '\\0' ? actual.slice(0, -1).join('') : '[' + actual.join(', ') + ']';
  }
  assert.equal(String(actual), cases[0].expected, id);
}
console.log('50 bilingual statements, trace outcomes and v1.0.0 cases verified.');
