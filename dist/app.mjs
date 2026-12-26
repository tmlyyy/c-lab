import {statements} from './lessons/statements.mjs';
import {sourceFits} from './input-limits.mjs';
import {checkStyle} from './norm-client.mjs';
import {normGuidance} from './norm-guidance.mjs';
import {buildAbout} from './about.mjs';
import {pseudocode, walkthrough} from './lessons/guide-content.mjs';
import {pilotGuides} from './lessons/guide-pilot.mjs';
import {renderIndentedPseudocode, renderExampleTrace} from './lesson-guide.mjs';
import {loadTimeout, compileTimeout, caseTimeout} from './run-timeouts.mjs';
import {exercises, exerciseById, levels, topics, tracks} from './catalog.mjs';
import {answerQuestion} from './code-help.mjs';
import {applyTranslations, diagnosticKey, localeFromBrowser, translator} from './i18n.mjs';
import {createCodeEditor} from './vendor/c-editor.mjs';

const $ = id => document.getElementById(id);
const storageKey = 'c-lab-v1';
let storageAvailable = true;
function readState() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) ?? {};
  } catch {
    storageAvailable = false;
    return {};
  }
}
const saved = readState();
function exerciseRecords(values, accepts) {
  return Object.fromEntries(Object.entries(values ?? {})
    .filter(([id, value]) => exerciseById.has(id) && accepts(value)));
}
const dateNumber = value => Number.isFinite(value) && value > 0;
const state = {
  drafts: exerciseRecords(saved.drafts, value => typeof value === 'string'),
  challengeDrafts: exerciseRecords(saved.challengeDrafts, value => typeof value === 'string'),
  passed: exerciseRecords(saved.passed, dateNumber),
  submitted: exerciseRecords(saved.submitted, dateNumber),
  active: exerciseById.has(saved.active) ? saved.active : undefined,
  split: Number.isFinite(saved.editorSplit) ? saved.editorSplit : (Number.isFinite(saved.split) ? 100 - saved.split : 60),
  whitespace: saved.whitespace === true,
  norm: saved.norm === true,
  normPassed: exerciseRecords(saved.normPassed, dateNumber),
  normSubmitted: exerciseRecords(saved.normSubmitted, dateNumber),
  locale: ['en', 'pt-BR'].includes(saved.locale) ? saved.locale : localeFromBrowser(navigator.languages ?? [navigator.language]),
};
let t = translator(state.locale);
const local = record => record[state.locale];
const page = $('page');
const work = $('workspace');
const cache = new Map();
const filter = {query: '', level: '', topic: ''};
let route;
let view;
let activeFile = 'source';
let position = {line: 1, column: 1};
let worker = null;
let watchdog;
let normTimer;

function persist() {
  if (storageAvailable) {
    try {
      localStorage.setItem(storageKey, JSON.stringify({...state, editorSplit: state.split}));
    } catch {
      storageAvailable = false;
    }
  }
  $('storage-warning').hidden = storageAvailable;
}

function node(tag, value = '', className = '') {
  const item = document.createElement(tag);
  if (value !== '') item.textContent = value;
  if (className) item.className = className;
  return item;
}
function link(value, href, className = '') {
  const anchor = node('a', value, className);
  anchor.href = href;
  return anchor;
}
function button(value, className, onClick) {
  const control = node('button', value, className);
  control.type = 'button';
  control.addEventListener('click', onClick);
  return control;
}
function option(value, label) {
  const item = node('option', label);
  item.value = value;
  return item;
}
function difficulty(level) {
  return node('span', t(level), 'difficulty ' + level);
}
function progressBar(done, total, label) {
  const item = node('progress');
  item.max = total;
  item.value = done;
  item.setAttribute('aria-label', label);
  return item;
}
function screenHeader(title, detail) {
  const head = node('header', '', 'page-heading');
  head.append(node('h1', title), node('p', detail));
  return head;
}
function practiceLink(id) {
  return '#practice/' + id;
}
function trackLink(track, id = track.exercises[0]) {
  return '#challenge/' + track.id + '/' + id;
}
function done(exercise) {
  return Boolean(state.passed[exercise.id] || state.submitted[exercise.id]);
}
function submitted(track) {
  return track.exercises.filter(id => state.submitted[id]).length;
}

function renderHome() {
  const container = node('div', '', 'home-page');
  const hero = node('section', '', 'hero');
  const intro = node('div', '', 'hero-copy');
  const marker = node('p', 'Learn. Code. Test. Repeat.', 'slogan');
  marker.lang = 'en';
  intro.append(marker, node('h1', t('homeTitle')), node('p', t('homeIntro'), 'hero-intro'));
  const actions = node('div', '', 'hero-actions');
  actions.append(link(t('startPractice'), practiceLink(state.active || exercises[0].id), 'button primary'),
    link(t('browseExercises'), '#exercises', 'button secondary'));
  intro.append(actions);
  const preview = link('', practiceLink('session_units'), 'hero-terminal');
  const terminalHeader = node('div', '', 'terminal-header');
  terminalHeader.append(node('span', 'workshop.c', 'terminal-file'), node('span', 'C11', 'runtime-label'));
  const pre = node('pre', '', 'terminal-code');
  const exampleLines = [
    [['int', 'syn-type'], [' stations = '], ['3', 'syn-number'], [';']],
    [['int', 'syn-type'], [' per_station = '], ['4', 'syn-number'], [';']],
    [['int', 'syn-type'], [' setup = '], ['2', 'syn-number'], [';']],
    [],
    [['// Count the units for the workshop.', 'syn-comment']],
  ];
  exampleLines.forEach((tokens, index) => {
    const line = node('span', '', 'terminal-line');
    line.append(node('span', String(index + 1), 'terminal-number'));
    line.firstChild.setAttribute('aria-hidden', 'true');
    tokens.forEach(([value, style]) => line.append(node('span', value, style)));
    pre.append(line);
  });
  const previewBottom = node('div', '', 'terminal-footer');
  previewBottom.append(node('span', local(exerciseById.get('session_units').text).title));
  preview.append(terminalHeader, pre, previewBottom);
  hero.append(intro, preview);
  container.append(hero);

  const heading = node('div', '', 'section-heading');
  heading.append(node('h2', t('learningPaths')), link(t('openChallenges'), '#challenge', 'text-link'));
  const paths = node('div', '', 'level-grid');
  for (const level of levels) {
    const list = exercises.filter(item => item.level === level);
    const card = link('', '#exercises?level=' + level, 'level-card');
    card.append(difficulty(level), node('p', t(level + 'Summary')), node('span', t('homeExercises', {count: list.length}), 'card-meta'));
    paths.append(card);
  }
  container.append(heading, paths);
  const active = exerciseById.get(state.active);
  if (active && Object.hasOwn(state.drafts, active.id)) {
    const recent = node('section', '', 'recent-banner');
    const copy = node('div');
    copy.append(node('h2', t('recentWork')), node('p', t('recentHint')));
    recent.append(copy, link(local(active.text).title, practiceLink(active.id), 'button secondary'));
    container.append(recent);
  }
  page.replaceChildren(container);
}

const normalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
function renderCatalog() {
  const head = screenHeader(t('exercises'), t('catalogIntro'));
  const form = node('div', '', 'filters');
  const query = node('input');
  query.type = 'search';
  query.value = filter.query;
  const byLevel = node('select');
  byLevel.append(option('', t('allLevels')), ...levels.map(level => option(level, t(level))));
  byLevel.value = filter.level;
  const byTopic = node('select');
  byTopic.append(option('', t('allTopics')), ...Object.entries(topics)
    .sort(([, one], [, two]) => local(one).localeCompare(local(two), state.locale))
    .map(([key, value]) => option(key, local(value))));
  byTopic.value = filter.topic;
  for (const [name, control] of [['search', query], ['level', byLevel], ['topic', byTopic]]) {
    const label = node('label', '', 'filter-field');
    label.append(node('span', t(name)), control);
    if (name === 'search') {
      label.classList.add('search-field');
      control.placeholder = t(name);
    }
    form.append(label);
  }
  const count = node('p', '', 'catalog-count');
  count.setAttribute('aria-live', 'polite');
  const list = node('div', '', 'exercise-list');
  function renderRows() {
    const needle = normalize(filter.query.trim());
    const matches = exercises.filter(item => {
      const words = [item.id, item.file, local(item.text).title, item.id.replaceAll('_', ' '), ...item.tags.map(key => local(topics[key]))];
      return (!filter.level || item.level === filter.level) && (!filter.topic || item.tags.includes(filter.topic))
        && (!needle || normalize(words.join(' ')).includes(needle));
    });
    count.textContent = t('catalogCount', {shown: matches.length, total: exercises.length});
    list.replaceChildren();
    for (const exercise of matches) {
      const row = link('', practiceLink(exercise.id), 'exercise-row');
      const status = node('span', done(exercise) ? '✓' : '○', 'row-status ' + (done(exercise) ? 'is-done' : ''));
      status.setAttribute('aria-hidden', 'true');
      const copy = node('div', '', 'row-copy');
      copy.append(node('strong', local(exercise.text).title),
        node('span', exercise.tags.map(key => local(topics[key])).join(' · '), 'row-tags'));
      row.append(status, copy, difficulty(exercise.level));
      if (done(exercise)) row.append(node('span', t('done'), 'sr-only'));
      list.append(row);
    }
    if (!matches.length) {
      const empty = node('div', '', 'empty-state');
      empty.append(node('p', t('noMatches')), button(t('clearFilters'), 'text-link', () => {
        Object.assign(filter, {query: '', level: '', topic: ''});
        query.value = byLevel.value = byTopic.value = '';
        renderRows();
        query.focus();
      }));
      list.append(empty);
    }
  }
  query.addEventListener('input', () => { filter.query = query.value; renderRows(); });
  byLevel.addEventListener('change', () => { filter.level = byLevel.value; renderRows(); });
  byTopic.addEventListener('change', () => { filter.topic = byTopic.value; renderRows(); });
  page.replaceChildren(head, form, count, list);
  renderRows();
}

function renderChallenge() {
  const list = node('div', '', 'track-list');
  for (const track of tracks) {
    const count = submitted(track);
    const firstUnsolved = track.exercises.find(id => !state.submitted[id]);
    const item = node('section', '', 'track-card');
    const body = node('div', '', 'track-copy');
    body.append(difficulty(track.level), node('h2', local(track.title)), node('p', local(track.description)));
    const sequence = node('ol', '', 'track-sequence');
    for (const id of track.exercises) {
      const row = node('li');
      row.append(link(local(exerciseById.get(id).text).title, trackLink(track, id), state.submitted[id] ? 'track-done' : ''));
      sequence.append(row);
    }
    body.append(sequence);
    const status = node('div', '', 'track-status');
    status.append(node('p', t('trackScore', {done: count, total: track.exercises.length}), 'card-meta'),
      progressBar(count, track.exercises.length, local(track.title)),
      link(t(count === 0 ? 'startTrack' : firstUnsolved ? 'resumeTrack' : 'reviewTrack'), trackLink(track, firstUnsolved), 'button secondary'));
    item.append(body, status);
    list.append(item);
  }
  page.replaceChildren(screenHeader(t('challenges'), t('challengeIntro')), list);
}

function renderProgress() {
  const complete = exercises.filter(done);
  const circuits = tracks.filter(track => submitted(track) === track.exercises.length);
  const stats = node('div', '', 'progress-stats');
  for (const [number, total, key] of [[complete.length, exercises.length, 'solvedExercises'], [circuits.length, tracks.length, 'completedTracks']]) {
    const stat = node('div', '', 'stat');
    stat.append(node('span', t(key)), node('strong', number + ' / ' + total));
    stats.append(stat);
  }
  const middle = node('div', '', 'progress-grid');
  const byLevel = node('section', '', 'progress-section');
  byLevel.append(node('h2', t('levelProgress')));
  for (const level of levels) {
    const items = exercises.filter(exercise => exercise.level === level);
    const count = items.filter(done).length;
    const row = node('div', '', 'progress-row');
    const label = node('div');
    label.append(difficulty(level), node('span', t('progressCount', {done: count, total: items.length})));
    row.append(label, progressBar(count, items.length, t(level)));
    byLevel.append(row);
  }
  const byTrack = node('section', '', 'progress-section');
  byTrack.append(node('h2', t('challengeProgress')));
  for (const track of tracks) {
    const count = submitted(track);
    const row = node('div', '', 'progress-row');
    const label = node('div');
    label.append(node('strong', local(track.title)), node('span', t('trackScore', {done: count, total: track.exercises.length})));
    row.append(label, progressBar(count, track.exercises.length, local(track.title)));
    byTrack.append(row);
  }
  middle.append(byLevel, byTrack);
  const recent = node('section', '', 'progress-section solved-list');
  recent.append(node('h2', t('recentSolved')));
  const sorted = complete.sort((left, right) => Math.max(Number(state.passed[right.id]) || 0, Number(state.submitted[right.id]) || 0)
    - Math.max(Number(state.passed[left.id]) || 0, Number(state.submitted[left.id]) || 0));
  if (!sorted.length) recent.append(node('p', t('noRecent')));
  sorted.slice(0, 6).forEach(item => recent.append(link(local(item.text).title, practiceLink(item.id), 'text-link')));
  page.replaceChildren(screenHeader(t('progress'), t('progressIntro')), stats, middle, recent);
}

function renderAbout() {
  page.replaceChildren(buildAbout(node, link, t));
}

function parseRoute() {
  const [hash, query = ''] = location.hash.slice(1).split('?');
  const [kind, first, second] = hash.split('/');
  if (kind === 'practice' && exerciseById.has(first)) return {kind, exercise: exerciseById.get(first)};
  const track = tracks.find(item => item.id === first);
  if (kind === 'challenge' && track) {
    const item = track.exercises.includes(second) ? second : track.exercises[0];
    return {kind, track, exercise: exerciseById.get(item)};
  }
  const selected = new URLSearchParams(query).get('level');
  if (kind === 'exercises' && levels.includes(selected)) {
    filter.level = selected;
    filter.topic = filter.query = '';
  }
  return {kind: ['exercises', 'challenge', 'progress', 'about'].includes(kind) ? kind : 'home'};
}

function routeToPage(focus = false) {
  if (worker) stopRun('stopped');
  clearTimeout(normTimer);
  route = parseRoute();
  if (route.exercise) {
    const key = route.kind + '/' + route.exercise.id;
    if (!cache.has(key)) cache.set(key, {
      pane: 'guide', tab: 'description', hints: 0, step: 0, selected: 0, target: 'all',
      results: new Map(), status: null, error: null, showAll: false,
    });
    view = cache.get(key);
    if (route.kind === 'practice') {
      state.active = route.exercise.id;
      persist();
    }
    work.hidden = false;
    openFile('source');
  }
  renderRoute();
  window.scrollTo(0, 0);
  if (focus) $('main-content').focus({preventScroll: true});
}

function renderRoute() {
  const isWork = Boolean(route.exercise);
  work.hidden = !isWork;
  page.hidden = isWork;
  $('footer').hidden = isWork || route.kind === 'about';
  document.body.classList.toggle('in-workspace', isWork);
  const nav = route.kind === 'practice' ? 'exercises' : route.kind;
  document.querySelectorAll('[data-nav]').forEach(item => {
    if (item.dataset.nav === nav) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });
  if (isWork) renderWorkspace();
  else ({home: renderHome, exercises: renderCatalog, challenge: renderChallenge, progress: renderProgress, about: renderAbout})[route.kind]();
}

function sourceCode() {
  const drafts = route.track ? state.challengeDrafts : state.drafts;
  return drafts[route.exercise.id] ?? route.exercise.starter;
}
function renderCursor() {
  $('cursor').textContent = t('cursor', position);
}
const editor = createCodeEditor($('code-editor'), {
  onCursor(line, column) {
    position = {line, column};
    renderCursor();
  },
  onChange(code) {
    const drafts = route.track ? state.challengeDrafts : state.drafts;
    drafts[route.exercise.id] = code;
    persist();
    if (worker) stopRun();
    view.compiled = false;
    view.completeRun = false;
    view.normBlocked = null;
    scheduleNorm();
    if (view.status || view.results.size || view.error || view.warning) {
      view.results.clear();
      view.error = null;
      view.warning = null;
      view.status = {key: 'updated'};
      renderTests();
    }
  },
});

function openFile(file) {
  activeFile = file;
  const exercise = route.exercise;
  const isHeader = file === 'header';
  editor.open(route.kind + '/' + exercise.id + '/' + file, isHeader ? exercise.header : sourceCode(),
    t(isHeader ? 'suppliedFile' : 'cCode'), isHeader);
  renderFiles();
  scheduleNorm(0);
}
function renderFiles() {
  const exercise = route.exercise;
  const files = [[exercise.file, 'source']];
  if (exercise.headerName) files.push([exercise.headerName, 'header']);
  $('editor-files').replaceChildren(...files.map(([name, key]) => {
    const control = button(name, 'file-tab', () => {
      openFile(key);
      if (key === 'source') editor.focus();
      else $('editor-files').querySelector('[aria-pressed="true"]').focus();
    });
    control.setAttribute('aria-pressed', String(activeFile === key));
    if (key === 'header') control.title = t('suppliedFile');
    return control;
  }));
  $('reset').hidden = activeFile === 'header';
  $('code-editor').querySelector('.cm-content')?.setAttribute('aria-label', t(activeFile === 'header' ? 'suppliedFile' : 'cCode'));
  renderCursor();
}

const guideTabs = [...document.querySelectorAll('[data-guide]')];
function setPane(pane) {
  view.pane = pane;
  $('workgrid').dataset.pane = pane;
  for (const item of document.querySelectorAll('[data-pane]:is(button)')) {
    item.setAttribute('aria-pressed', String(item.dataset.pane === pane));
  }
}
function renderWorkspace() {
  setPane(view.pane);
  const {exercise, track} = route;
  const content = local(exercise.text);
  $('breadcrumb').replaceChildren(link(t(track ? 'challenges' : 'allExercises'), track ? '#challenge' : '#exercises'),
    node('span', '/', 'crumb-divider'), node('span', track ? local(track.title) : t('practice')));
  const labels = [];
  if (track) {
    labels.push(node('span', t('trackStep', {step: track.exercises.indexOf(exercise.id) + 1, total: track.exercises.length})));
  }
  if (track ? state.submitted[exercise.id] : done(exercise)) labels.push(node('span', '✓ ' + t('done'), 'solved-tag'));
  if ((track ? state.normSubmitted : state.normPassed)[exercise.id]) {
    labels.push(node('span', '✓ ' + t('normDone'), 'solved-tag'));
  }
  $('work-status').replaceChildren(...labels);
  $('exercise-title').textContent = content.title;
  $('exercise-badges').replaceChildren(difficulty(exercise.level), node('span', t(exercise.kind), 'type-label'),
    ...exercise.tags.map(key => node('span', local(topics[key]), 'topic-label')));
  $('code-help').hidden = Boolean(track);
  $('challenge-cases').hidden = !track;
  $('whitespace').checked = state.whitespace;
  $('norm-mode').checked = state.norm;
  renderFiles();
  renderGuide();
  renderTests();
  renderChallengeNext();
}

function inputFor(test) {
  if (route.exercise.kind === 'program' && !test.args.length) return t('noArguments');
  return test.args.map(argument => argument === null ? 'NULL' : JSON.stringify(argument)).join(', ');
}
function showOutput(value) {
  if (value === '') return '∅';
  return state.whitespace ? value.replaceAll(' ', '·').replaceAll('\t', '→').replaceAll('\n', '↵\n').replaceAll('\0', '\\0') : value;
}
function output(value) {
  const result = node('pre', showOutput(value));
  if (value === '') result.setAttribute('aria-label', t('empty'));
  return result;
}
function renderStatement(container, exercise, track) {
  const {objective, parameters, result} = local(statements[exercise.id]);
  const program = exercise.kind === 'program';
  const mutation = exercise.signature?.startsWith('void');
  const heading = t(program ? 'stdoutLabel' : mutation ? 'afterCall' : 'returnLabel');
  const info = node('dl', '', 'statement-info');
  function field(label, value) {
    info.append(node('dt', label), node('dd', value));
  }
  field(t('sourceFile'), exercise.file);
  if (exercise.headerName) field(t('providedHeader'), exercise.headerName);
  field(t('allowedFunctions'), exercise.allowed.join(', ') || t('noCalls'));
  container.append(node('strong', exercise.id + ' · ' + t(exercise.level)), info,
    node('h2', t('objective')), node('p', objective, 'description'));
  if (program) {
    container.append(node('p', t('writeMain')));
  } else {
    container.append(node('h2', t('prototype')), node('pre', exercise.signature + ';', 'signature'),
      node('p', t('functionOnly'), 'muted'));
  }
  container.append(node('h2', t(program ? 'argumentsLabel' : 'parameters')), node('p', parameters),
    node('h2', heading), node('p', result));
  const restrictions = node('ul', '', 'restriction-list');
  for (const rule of local(exercise.text).rules) {
    if (program && rule.startsWith('ac ')) continue; // Already described in the arguments section.
    restrictions.append(node('li', rule));
  }
  container.append(node('h2', t('restrictions')), restrictions);
  const table = node('table', '', 'statement-examples');
  table.createCaption().textContent = t('examples');
  const header = table.createTHead().insertRow();
  for (const label of [t('input'), heading]) {
    const th = node('th', label);
    th.scope = 'col';
    header.append(th);
  }
  const body = table.createTBody();
  const stringResult = program || /^(char\s+\*|void\s+\w+\(char \*)/.test(exercise.signature);
  for (const test of track ? exercise.cases.slice(0, 1) : exercise.cases) {
    const row = body.insertRow();
    const args = test.args.map((arg, i) => {
      if (arg === null) return 'NULL';
      if (exercise.signature?.includes('char mark') && i === test.args.length - 1) {
        return "'" + arg + "'";
      }
      return JSON.stringify(arg);
    });
    row.insertCell().textContent = args.join(', ') || t('noArguments');
    // The pointer harness reports "OK" for a safe NULL call, not a return value.
    row.insertCell().textContent = exercise.id === 'limit_reading' && test.args[0] === null
      ? t('noWrite') : stringResult ? JSON.stringify(test.expected) : test.expected;
  }
  container.append(table);
  if (program) container.append(node('p', t('newlineNote'), 'case-note'));
  if (track) container.append(node('p', t('challengeNote'), 'case-note'));
}

function renderGuide(moveFocus = false) {
  const {exercise, track} = route;
  const {hints} = local(exercise.text);
  const container = $('guide-content');
  const tab = view.tab;
  container.classList.toggle('pilot-reading', tab === 'pseudocode' || tab === 'execution');
  const panel = container.closest('.guide-panel');
  panel.classList.add('guide-pilot');
  const header = panel.querySelector('.guide-header');
  const title = panel.querySelector('.guide-title');
  if (title.parentElement !== panel) header.before(title);
  for (const item of guideTabs) {

    const active = item.dataset.guide === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
  }
  container.setAttribute('aria-labelledby', 'tab-' + tab);
  container.replaceChildren();
  if (tab === 'description') {
    renderStatement(container, exercise, track);
    return;
  }
  if (tab === 'hints') {
    container.append(node('p', t('hintIntro'), 'muted'));
    for (const [index, hint] of hints.slice(0, view.hints).entries()) {
      const block = node('div', '', 'hint');
      block.append(node('h3', t('hintNumber', {number: index + 1})), node('p', hint));
      container.append(block);
    }
    if (view.hints < hints.length) {
      const reveal = button(t('revealHint', {number: view.hints + 1}), 'button secondary', () => {
        view.hints++;
        renderGuide(true);
      });
      container.append(reveal);
      if (moveFocus) reveal.focus({preventScroll: true});
    } else if (moveFocus) container.focus({preventScroll: true});
    return;
  }
  const pilot = pilotGuides[exercise.id];
  if (tab === 'pseudocode') {
    renderIndentedPseudocode(container, local(pilot?.pseudocode ?? pseudocode[exercise.id]), {node, t});
    return;
  }
  const guide = pilot ?? {
    title: {en: t('computer'), 'pt-BR': t('computer')},
    steps: walkthrough(exercise),
  };
  renderExampleTrace(container, guide, view.step, (delta, focus) => {
    view.step += delta;
    renderGuide(focus);
  }, moveFocus, {node, button, local, t});
}

function renderChallengeNext() {
  const box = $('challenge-next');
  box.hidden = !route.track || !state.submitted[route.exercise.id];
  box.replaceChildren();
  if (box.hidden) return;
  const {track, exercise} = route;
  const next = track.exercises.slice(track.exercises.indexOf(exercise.id) + 1).find(id => !state.submitted[id])
    ?? track.exercises.find(id => !state.submitted[id]);
  if (next) {
    box.append(link(t('nextChallenge'), trackLink(track, next), 'button primary'));
  } else {
    box.append(node('strong', '✓ ' + t('challengeComplete'), 'solved-tag'), link(t('viewChallenge'), '#challenge', 'button secondary'));
  }
}

function visibleCases() {
  const cases = route.exercise.cases;
  return cases.map((_, index) => index).filter(index => !route.track || index === 0 || view.showAll);
}
function testName(index) {
  return route.track && index > 0 ? t('challengeExtra') + ' ' + index : local(route.exercise.cases[index].name);
}
function renderTests() {
  const shown = visibleCases();
  const select = $('run-target');
  select.replaceChildren(option('all', t('allCases')), ...shown.filter(index => !route.track || index === 0)
    .map(index => option(String(index), testName(index))));
  select.value = view.target;
  select.disabled = Boolean(worker);
  $('submit').disabled = Boolean(worker);
  $('norm-mode').disabled = Boolean(worker);
  $('run-label').textContent = t(worker ? 'stop' : 'run');
  const summary = $('test-summary');
  summary.textContent = view.status ? t(view.status.key, view.status.values) : t('testsReady');
  summary.className = view.status?.tone ?? '';

  const list = $('case-list');
  const focused = list.contains(document.activeElement) ? document.activeElement.dataset.index : null;
  list.replaceChildren(...shown.map(index => {
    const result = view.results.get(index);
    const item = button(testName(index), 'case-chip', () => {
      view.selected = index;
      if (!route.track || index === 0) view.target = String(index);
      renderTests();
    });
    item.dataset.index = index;
    item.setAttribute('aria-pressed', String(index === view.selected));
    if (result) {
      item.setAttribute('aria-label', testName(index) + ' · ' + t(result.passed ? 'casePassed' : 'caseFailed'));
      const mark = node('span', result.passed ? '✓' : '×', result.passed ? 'pass' : 'fail');
      mark.setAttribute('aria-hidden', 'true');
      item.prepend(mark);
    }
    return item;
  }));
  if (focused !== null) list.querySelector('[data-index="' + focused + '"]')?.focus({preventScroll: true});
  renderNorm();
  renderDiagnostic();
  renderComparison();
}

function scheduleNorm(delay = 420) {
  clearTimeout(normTimer);
  const filename = route.exercise.file;
  const source = sourceCode();
  const current = view;
  if (current.normReport?.source !== source) current.normReport = null;
  if (!state.norm || activeFile === 'header') {
    editor.showNorm(false);
  } else if (current.normReport) {
    markNorm(current.normReport.diagnostics);
  } else {
    editor.showNorm(true);
  }
  if (state.norm && !current.normReport) {
    normTimer = setTimeout(async () => {
      const diagnostics = await checkStyle(filename, source);
      if (current !== view || !route.exercise || route.exercise.file !== filename || source !== sourceCode()) return;
      current.normReport = {source, diagnostics};
      markNorm(diagnostics);
      renderNorm();
    }, delay);
  }
  renderNorm();
}

function markNorm(diagnostics) {
  const enabled = state.norm && activeFile === 'source';
  const lines = diagnostics?.flatMap(error => error.highlights.map(point => point.lineno));
  editor.showNorm(enabled, lines);
}

function renderNorm() {
  const box = $('norm-result');
  box.hidden = !state.norm;
  if (box.hidden) return;
  const diagnostics = view.normReport?.diagnostics;
  const failed = diagnostics?.some(error => error.level === 'Error');
  const running = worker && !view.completeRun;
  const executed = view.results.size > 0;
  const failedTest = [...view.results.values()].some(result => !result.passed);
  const runFailed = view.status?.key === 'stopped' || (view.compiled && (!view.completeRun && !running ||
    [...view.results.values()].some(result => result.error)));
  const lines = node('ul', '', 'norm-status');
  function status(key, tone = '') {
    const item = node('li', '', tone);
    const symbol = node('span', tone === 'pass' ? '✓' : tone === 'fail' ? '×' : '·');
    symbol.setAttribute('aria-hidden', 'true');
    item.append(symbol, node('span', t(key)));
    lines.append(item);
  }
  if (runFailed) status(view.compiled ? 'normExecutionFailed' : 'normRunFailed', 'fail');
  else if (view.compiled && !running) status('normCompiled', 'pass');
  else if (view.error) status('normCompileFailed', 'fail');
  else status(running ? 'normRunPending' : 'normRunWaiting');
  if (failedTest) status('normTestingFailed', 'fail');
  else if (view.completeRun && executed) {
    status(view.results.size === route.exercise.cases.length ? 'normTestingAll' : 'normTestingSome', 'pass');
  } else status('normTestingWaiting');

  if (diagnostics === undefined) status('normPending');
  else if (diagnostics === null) status('normUnavailable');
  else status(failed ? 'normFailed' : 'normPassed', failed ? 'fail' : 'pass');

  const oldDetails = box.querySelector('details');
  box.replaceChildren(lines);
  if (diagnostics?.length) {
    // Keep an open report open across test updates and avoid destroying focused links.
    if (oldDetails?.report === diagnostics && oldDetails?.locale === state.locale) box.append(oldDetails);
    else {
      const details = node('details', '', 'norm-feedback');
      details.open = oldDetails?.open ?? true;
      details.report = diagnostics;
      details.locale = state.locale;
      const list = node('ul', '', 'norm-issues');
      for (const error of diagnostics) {
        const [rule, advice] = normGuidance(error, state.locale);
        const point = error.highlights[0];
        const item = node('li', '', error.level === 'Error' ? '' : 'notice');
        const heading = point ? button(t('normLine', {line: point.lineno, rule}), 'text-link', () => {
          setPane('editor');
          if (activeFile !== 'source') openFile('source');
          editor.goTo(point.lineno, point.column, true);
        }) : node('strong', rule);
        const original = node('code', error.name + ' · ' + error.text);
        original.lang = 'en';
        item.append(heading, node('p', advice), original);
        if (error.level !== 'Error') item.prepend(node('small', t('normNotice')));
        list.append(item);
      }
      details.append(node('summary', t('normReview', {count: diagnostics.length})), list);
      box.append(details);
    }
  }
  if (view.normBlocked) box.append(node('p', t(view.normBlocked), 'case-note'));
}

function renderDiagnostic() {
  const block = $('diagnostic');
  block.replaceChildren();
  const message = view.error ?? view.warning;
  block.classList.toggle('warning', !view.error && Boolean(view.warning));
  block.hidden = !message;
  if (block.hidden) return;
  const {key, values, detail, detailKey} = message;
  block.append(node('strong', t(key, values)));
  if (detailKey) block.append(node('p', t(detailKey)));
  if (!detail) return;
  const raw = node('pre', detail);
  raw.lang = 'en';
  block.append(raw);
  if (Number.isInteger(values?.status)) block.append(node('p', t('exitCode') + ' ' + values.status));
  block.append(node('strong', t('guidance')), node('p', t(diagnosticKey(detail))));
  const lines = [...detail.matchAll(/([\w-]+\.[ch]):(\d+):(\d+):/g)];
  const point = lines.find(entry => [route.exercise.file, route.exercise.headerName].includes(entry[1]));
  if (point) block.append(button(t('lineError', {line: point[2]}), 'text-link', () => {
    setPane('editor');
    openFile(point[1] === route.exercise.headerName ? 'header' : 'source');
    editor.goTo(Number(point[2]), Number(point[3]));
  }));

}
function renderComparison() {
  const box = $('comparison');
  box.replaceChildren();
  const result = view.results.get(view.selected);
  if (route.track && view.selected > 0) {
    const key = result ? (result.passed ? 'hiddenPassed' : 'hiddenFailed') : 'hiddenDetails';
    box.append(node('p', t(key), 'case-note'));
    return;
  }
  const test = route.exercise.cases[view.selected];
  if (!test) return;
  const inputs = node('div', '', 'case-input');
  inputs.append(node('span', t('input')), node('code', inputFor(test)));
  const row = node('div', '', 'outputs');
  const expected = node('div', '', 'output-cell');
  expected.append(node('span', t('expected')), output(test.expected));
  const actual = node('div', '', 'output-cell');
  if (result) actual.classList.add(result.passed ? 'output-pass' : 'output-fail');
  actual.append(node('span', t('actual')), result?.actual != null ? output(result.actual) : node('pre', t('waiting'), 'muted'));
  row.append(expected, actual);
  box.append(inputs, row);
  if (result?.terminal) {
    const panel = node('details', '', 'terminal');
    panel.open = true;
    panel.append(node('summary', t('terminal')));
    for (const channel of ['stdout', 'stderr']) {
      panel.append(node('code', channel), node('pre', result.terminal[channel] || '∅'));
    }
    panel.append(node('p', result.terminal.exitCode == null ? t('unknownExit') : t('exitCode') + ' ' + result.terminal.exitCode));
    box.append(panel);
  }
  if (result?.error) {
    if (result.error.detail) box.append(node('pre', result.error.detail));
    box.append(node('p', t(result.error.key, result.error.values), 'result-error'));
    if (result.error.detail) box.append(node('p', t(diagnosticKey(result.error.detail))));
  } else if (result && !result.passed && result.actual === test.expected) {
    box.append(node('p', t('byteMismatch'), 'result-error'));
  } else if (result && !result.passed && result.actual != null) {
    const actualChars = [...result.actual];
    const expectedChars = [...test.expected];
    let i = 0;
    while (i < expectedChars.length && actualChars[i] === expectedChars[i]) i++;
    const visible = char => {
      const key = {' ': 'space', '\n': 'newline', '\t': 'tabChar', '\uFEFF': 'bomChar'}[char];
      return char === undefined ? t('endOutput') : key ? t(key) : JSON.stringify(char);
    };
    box.append(node('p', t('diffAt', {n: i + 1}) + ' ' + t('expected') + ': ' + visible(expectedChars[i]) +
      ' · ' + t('actual') + ': ' + visible(actualChars[i]), 'result-error'));
    if (test.target !== 'stdout') box.append(node('p', t('returnMismatch')));
  }
}

function stopRun(key) {
  if (!worker) return;
  worker.terminate();
  worker = null;
  clearTimeout(watchdog);
  if (key) view.status = {key, values: view.error?.values, tone: key === 'stopped' ? '' : 'fail'};
  renderTests();
}

function run(submit = false) {
  if (worker) {
    if (!submit) stopRun('stopped');
    return;
  }
  const {exercise, track} = route;
  const indexes = submit
    ? exercise.cases.map((_, index) => index)
    : view.target === 'all' ? (track ? [0] : visibleCases()) : [Number(view.target)];
  if (matchMedia('(max-width: 750px)').matches) setPane('tests');
  view.warning = null;
  view.showAll = submit;
  if (submit) view.target = 'all';
  view.selected = indexes[0];
  view.error = null;
  view.results.clear();
  view.status = {key: 'starting'};
  view.compiled = false;
  view.completeRun = false;
  view.normBlocked = null;
  const code = sourceCode();
  if (!sourceFits(code)) {
    view.error = {key: 'sourceLimit'};
    view.status = {key: 'sourceLimit', tone: 'fail'};
    renderTests();
    return;
  }
  if (typeof Worker !== 'function' || typeof WebAssembly !== 'object' ||
    !globalThis.crypto?.subtle || typeof TransformStream !== 'function' || typeof DecompressionStream !== 'function') {
    view.error = {key: 'browserUnsupported'};
    view.status = {key: 'browserUnsupported', tone: 'fail'};
    renderTests();
    return;
  }
  const enforceNorm = submit && state.norm;
  const report = enforceNorm ? checkStyle(exercise.file, code) : null;
  let currentTest;
  function watch(ms) {
    clearTimeout(watchdog);
    watchdog = setTimeout(() => {
      if (currentTest === undefined) {
        view.error = {key: 'compileTimeout'};
        stopRun('compileTimeout');
        return;
      }
      view.selected = currentTest;
      view.results.set(currentTest, {passed: false, actual: null, error: {key: 'timedOut'}});
      stopRun('timedOut');
    }, ms);
  }
  try {
    worker = new Worker(new URL('./compiler-worker.mjs', import.meta.url), {type: 'module'});
  } catch {
    view.error = {key: 'compilerFailure', detailKey: 'loadAsset'};
    view.status = {key: 'compilerFailure', tone: 'fail'};
    renderTests();
    return;
  }
  const runWorker = worker;
  runWorker.onmessage = async ({data}) => {
    if (runWorker !== worker) return;
    if (data.type === 'phase') {
      view.status = {key: 'compiling', values: {file: exercise.file}};
      watch(compileTimeout);
    } else if (data.type === 'warning') {
      view.warning = {...data, key: 'warning'};
    } else if (data.type === 'caseStart') {
      currentTest = data.index;
      view.compiled = true;
      view.status = {key: 'testing', values: {number: indexes.indexOf(data.index) + 1, total: indexes.length}};
      watch(caseTimeout);
    } else if (data.type === 'caseResult') {
      view.results.set(data.index, data.result);
    } else if (data.type === 'error') {
      view.error = data;
      stopRun(data.key);
      return;
    } else if (data.type === 'done') {
      const passed = indexes.filter(index => view.results.get(index)?.passed).length;
      const allPassed = passed === indexes.length;
      view.status = {key: submit ? 'submitted' : 'result', values: {passed, total: indexes.length}, tone: allPassed ? 'pass' : 'fail'};
      if (!allPassed) view.selected = indexes.find(index => !view.results.get(index)?.passed);
      clearTimeout(watchdog);
      view.completeRun = true;
      if (submit && allPassed) {
        const diagnostics = enforceNorm ? await report : [];
        if (runWorker !== worker) return;
        if (enforceNorm) {
          view.normReport = {source: code, diagnostics};
          markNorm(diagnostics);
        }
        if (diagnostics && !diagnostics.some(error => error.level === 'Error')) {
          const time = Date.now();
          (track ? state.submitted : state.passed)[exercise.id] = time;
          if (enforceNorm) (track ? state.normSubmitted : state.normPassed)[exercise.id] = time;
          persist();
        } else {
          view.normBlocked = diagnostics ? 'normNeedsFix' : 'normNeedsCheck';
        }
      }
      stopRun();
      renderWorkspace();
      return;
    }
    renderTests();
  };
  runWorker.onmessageerror = runWorker.onerror = () => {
    if (runWorker !== worker) return;
    view.error = {key: 'compilerFailure', detailKey: 'loadAsset'};
    stopRun('compilerFailure');
  };
  watch(loadTimeout);
  runWorker.postMessage({id: exercise.id, code, indexes});
  renderTests();
}

const helpDialog = $('help-dialog');
function showHelp(intent) {
  const result = view.results.get(view.selected);
  const details = answerQuestion({
    locale: state.locale, t, intent, question: intent ? '' : $('help-question').value,
    code: editor.context().code, content: local(route.exercise.text),
    result, test: route.exercise.cases[view.selected], error: view.error,
  });
  const [title, message, example] = details;
  const box = $('help-answer');
  box.replaceChildren(node('strong', title), node('p', message));
  if (example) box.append(node('pre', example));
}
$('code-help').addEventListener('click', () => {
  if (route.track) return;
  const {code, selected} = editor.context();
  $('help-context').hidden = !code;
  $('help-context-label').textContent = t(selected ? 'helpSelection' : 'helpLine');
  $('help-snippet').textContent = code.slice(0, 400);
  $('help-question').value = '';
  $('help-answer').replaceChildren();
  helpDialog.showModal();
});
$('help-form').addEventListener('submit', event => { event.preventDefault(); showHelp(); });
document.querySelectorAll('[data-help]').forEach(control => {
  control.addEventListener('click', () => showHelp(control.dataset.help));
});

for (const tab of guideTabs) {
  tab.addEventListener('click', () => {
      view.tab = tab.dataset.guide;
    renderGuide();
  });
  tab.addEventListener('keydown', event => {
    const visible = [...tab.parentElement.querySelectorAll('[data-guide]:not([hidden])')];
    const index = visible.indexOf(tab);
    const positions = {ArrowLeft: (index - 1 + visible.length) % visible.length, ArrowRight: (index + 1) % visible.length, Home: 0, End: visible.length - 1};
    if (!(event.key in positions)) return;
    event.preventDefault();
    visible[positions[event.key]].click();
    visible[positions[event.key]].focus();
  });
}

const resize = $('resize');
function setSplit(value) {
  state.split = Math.max(51, Math.min(70, Number(value) || 60));
  $('workgrid').style.setProperty('--split', state.split + '%');
  resize.setAttribute('aria-valuenow', String(Math.round(state.split)));
}
setSplit(state.split);
resize.addEventListener('pointerdown', event => {
  if (event.button === 0) resize.setPointerCapture(event.pointerId);
});
resize.addEventListener('pointermove', event => {
  if (!resize.hasPointerCapture(event.pointerId)) return;
  const rect = $('workgrid').getBoundingClientRect();
  setSplit(100 * (event.clientX - rect.left) / rect.width);
});
resize.addEventListener('lostpointercapture', persist);
resize.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  setSplit({ArrowLeft: state.split - 2, ArrowRight: state.split + 2, Home: 51, End: 70}[event.key]);
  persist();
});

$('run-target').addEventListener('change', event => {
  view.target = event.target.value;
  if (view.target !== 'all') view.selected = Number(view.target);
  renderTests();
});
$('norm-mode').addEventListener('change', event => {
  state.norm = event.target.checked;
  persist();
  if (state.norm && view.normReport?.diagnostics === null) view.normReport = null;
  scheduleNorm(0);
});
$('whitespace').addEventListener('change', event => {
  state.whitespace = event.target.checked;
  persist();
  renderGuide();
  renderComparison();
});
for (const control of document.querySelectorAll('button[data-pane]')) {
  control.onclick = () => { setPane(control.dataset.pane); };
}
$('run').addEventListener('click', () => run());
$('submit').addEventListener('click', () => run(true));
$('reset').addEventListener('click', () => {
  if (activeFile !== 'source' || editor.text() === route.exercise.starter) return;
  $('reset-dialog').returnValue = '';
  $('reset-dialog').showModal();
});
$('reset-dialog').addEventListener('close', () => {
  if ($('reset-dialog').returnValue === 'reset') editor.reset(route.exercise.starter);
});
document.addEventListener('keydown', event => {
  // A file/guide tab or the language picker may still have focus after a switch.
  // Leave native text inputs, dialogs and CodeMirror's own keymap alone.
  if (route.exercise && activeFile === 'source' &&
      event.target.matches('#locale, .file-tab, [data-guide], button[data-pane]') &&
      $('code-editor').getClientRects().length && !document.querySelector('dialog[open]') &&
      editor.handleHistory(event)) return;
  if (!route.exercise || !(event.ctrlKey || event.metaKey) || event.key !== 'Enter' || document.querySelector('dialog[open]')) return;
  event.preventDefault();
  if (!event.repeat) run();
});
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  $('main-content').focus();
});

function translatePage() {
  t = translator(state.locale);
  document.documentElement.lang = state.locale;
  document.title = t('documentTitle');
  document.querySelector('meta[name="description"]').content = t('aboutIntro');
  $('locale').value = state.locale;
  applyTranslations(document, t);
}
$('locale').addEventListener('change', event => {
  state.locale = event.target.value;
  persist();
  translatePage();
  renderRoute();
});
window.addEventListener('hashchange', () => routeToPage(true));
translatePage();
persist();
routeToPage();
