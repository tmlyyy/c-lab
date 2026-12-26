import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {createNormEngine} from '../dist/norm-engine.mjs';
import {exercises} from '../dist/catalog.mjs';
import {pilotGuides} from '../dist/lessons/guide-pilot.mjs';
import {pseudocode, walkthrough} from '../dist/lessons/guide-content.mjs';

const wheel = '../dist/vendor/norm-runtime/norminette-3.3.60-py3-none-any.whl';
const check = await createNormEngine(async () => new Uint8Array(await readFile(new URL(wheel, import.meta.url))));
const relevant = errors => errors.filter(error => error.name !== 'INVALID_HEADER');
const getNames = errors => relevant(errors).map(error => error.name);
const source = (body, args = 'void', label = 'sample') => `int\t${label}(${args})\n{\n${body}\n}\n`;
const comment = width => '/* ' + 'a'.repeat(width - 6) + ' */\n';
const fn = '\treturn (0);';

const cases = [
  ['80 columns', comment(80) + '\n' + source(fn), []],
  ['81 columns', comment(81) + '\n' + source(fn), ['LINE_TOO_LONG']],
  ['25 lines inside braces', source('\tx++;\n'.repeat(24) + '\treturn (x);', 'int x'), []],
  ['26 lines inside braces', source('\tx++;\n'.repeat(25) + '\treturn (x);', 'int x'), ['TOO_MANY_LINES']],
  ['five definitions', Array.from({length: 5}, (_, i) => source(fn, 'void', 'helper_' + i)).join('\n'), []],
  ['six definitions', Array.from({length: 6}, (_, i) => source(fn, 'void', 'helper_' + i)).join('\n'), ['TOO_MANY_FUNCS']],
  ['five variables', source('abcde'.split('').map(name => '\tint\t' + name + ';\n').join('') + '\n' + fn), []],
  ['six variables', source('abcdef'.split('').map(name => '\tint\t' + name + ';\n').join('') + '\n' + fn), ['TOO_MANY_VARS_FUNC']],
  ['four parameters', source(fn, 'int a, int b, int c, int d'), []],
  ['five parameters', source(fn, 'int a, int b, int c, int d, int e'), ['TOO_MANY_ARGS']],
  ['explicit void parameter', source(fn, 'void'), []],
  ['implicit parameter list', source(fn, ''), ['NO_ARGS_VOID']],
  ['two instructions', source('\tx++; return (x);', 'int x'), ['TOO_MANY_INSTR']],
  ['spaces instead of tab', source('    return (0);'), ['TOO_FEW_TAB']],
  ['declaration after instructions', source('\tx++;\n\tint\ty;\n\n\treturn (x);', 'int x'), ['VAR_DECL_START_FUNC']],
  ['local initialization', source('\tint\tx = 0;\n\n\treturn (x);'), ['DECL_ASSIGN_LINE']],
  ['static and const initialization', source('\tstatic int\tx = 0;\n\tconst int\ty = 1;\n\n\treturn (x + y);'), []],
  ['brace placement', 'int\tsample(void)\n{\treturn (0);\n}\n', ['BRACE_SHOULD_EOL']],
  ['binary operator spacing', source('\treturn (1+2);'), ['SPC_BFR_OPERATOR']],
  ['pointer spelling', source('\treturn (*text);', 'const char *text'), []],
  ['space after pointer', source('\treturn (*text);', 'const char * text'), ['SPC_AFTER_POINTER']],
  ['return without parentheses', source('\treturn 0;'), ['RETURN_PARENTHESIS']],
  ['non-snake-case name', source(fn, 'void', 'badName'), ['FORBIDDEN_CHAR_NAME']],
  ['for', source('\tfor (x = 0; x < 1; x++)\n\t\tx++;\n\treturn (x);', 'int x'), ['FORBIDDEN_CS']],
  ['do while', source('\tdo\n\t{\n\t\tx++;\n\t}\n\twhile (x < 1);\n\treturn (x);', 'int x'), ['WRONG_SCOPE']],
  ['switch and case', source('\tswitch (x)\n\t{\n\t\tcase 0:\n\t\t\treturn (1);\n\t}\n\treturn (0);', 'int x'), ['FORBIDDEN_CS']],
  ['goto', source('\tgoto end;\nend:\n\treturn (0);'), ['GOTO_FBIDDEN']],
  ['ternary', source('\treturn (x ? 1 : 0);', 'int x'), ['TERNARY_FBIDDEN']],
  ['trailing space', source(fn + ' '), ['SPC_BEFORE_NL']],
  ['empty line inside function', source('\n' + fn), ['EMPTY_LINE_FUNCTION']],
  ['comment outside', '/* code-like text: for ? while */\n\n' + source(fn), []],
  ['comment inside', source('\t/* comment */\n' + fn), ['WRONG_SCOPE_COMMENT']],
  ['tokens inside a string', source('\tconst char\t*text = "for { ?  a;  b /* x */";\n\n\treturn (*text);'), []],
  ['C Lab starter named like a function', source(fn, 'int ac, char **av', 'main'), []],
];

const official = process.env.NORMINETTE_CLI;
const folder = official ? mkdtempSync(join(tmpdir(), 'clab-norm-')) : null;
function verify(subject, filename, text, expected) {
  const browser = check(filename, text);
  const names = getNames(browser);
  assert.ok(expected.length ? expected.every(name => names.includes(name)) : names.length === 0, subject + ': ' + names);
  if (!official) return;
  const path = join(folder, filename);
  writeFileSync(path, text);
  let output;
  try {
    output = execFileSync(official, ['-f', 'json', '--no-colors', path], {encoding: 'utf8'});
  } catch (error) {
    if (error.status !== 1) throw error;
    output = error.stdout;
  }
  assert.deepEqual(JSON.parse(output).files[0].errors, browser, 'CLI diagnostic parity: ' + subject);
}

try {
  for (const [label, text, expected] of cases) verify(label, 'sample.c', text, expected);
  for (const exercise of exercises) {
    verify(exercise.id + ' starter', exercise.file, exercise.starter, []);
    const code = await readFile(new URL('./solutions/' + exercise.file, import.meta.url), 'utf8');
    verify(exercise.id + ' solution', exercise.file, code, []);
    const pilot = pilotGuides[exercise.id];
    const steps = pilot?.steps ?? walkthrough(exercise);
    assert.ok(steps.length >= 2, exercise.id);
    for (const locale of ['en', 'pt-BR']) {
      assert.ok((pilot?.pseudocode ?? pseudocode[exercise.id])[locale].includes('\n'), exercise.id);
      assert.ok(steps.every(step => step.text[locale] && !/undefined|NaN/.test(step.text[locale])), exercise.id);
    }
  }
} finally {
  if (folder) rmSync(folder, {recursive: true});
}

console.log(`${cases.length} Norm fixtures, 50 starters, 50 reference solutions and 50 bilingual guides verified${official ? ' with official CLI parity' : ''}.`);
