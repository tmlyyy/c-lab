import {exercises, levels, tracks} from './catalog.mjs';

const icons = {
  code: 'M8 6l-6 6 6 6m8-12l6 6-6 6m-2-15-4 18',
  terminal: 'M3 5h18v14H3zM6 9l3 3-3 3m6 0h5',
  play: 'M8 4l13 8-13 8z',
  clock: 'M9 2h6m-3 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 4v4l3 2m4-9 2-2',
  bulb: 'M9 18v-2a6 6 0 1 1 6 0v2M9 18h6m-5 3h4',
  list: 'M9 6h12M9 12h12M9 18h12M3 6h2m-2 6h2m-2 6h2',
  bars: 'M4 20V12m5 8V8m5 12v-6m5 6V4',
  monitor: 'M3 4h18v13H3zm9 13v4m-4 0h8',
  layers: 'm12 3 10 5-10 5L2 8zm-10 9 10 5 10-5M2 16l10 5 10-5',
  github: 'M12 1a11 11 0 0 0-3.48 21.43c.55.1.75-.24.75-.53v-2.07c-3.06.66-3.71-1.3-3.71-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.69.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.48-2.44-.28-5-1.22-5-5.44 0-1.2.42-2.18 1.13-2.95-.11-.28-.5-1.4.11-2.92 0 0 .92-.3 3.03 1.13A10.5 10.5 0 0 1 12 6.27c.94 0 1.88.13 2.76.37 2.1-1.43 3.03-1.13 3.03-1.13.6 1.52.23 2.64.11 2.92.7.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.16-5.02 5.43.4.35.75 1.02.75 2.05v3.04c0 .3.2.64.76.53A11 11 0 0 0 12 1z',
};

function icon(name, node) {
  const shape = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const path = document.createElementNS(shape.namespaceURI, 'path');
  shape.setAttribute('viewBox', '0 0 24 24');
  shape.setAttribute('aria-hidden', 'true');
  shape.setAttribute('focusable', 'false');
  path.setAttribute('d', icons[name]);
  shape.append(path);
  const wrapper = node('span', '', 'about-icon');
  wrapper.append(shape);
  return wrapper;
}

export function buildAbout(node, link, t) {
  function section(label) {
    const element = node('section', '', 'about-section');
    element.append(node('h2', t(label)));
    return element;
  }
  function card(symbol, title, detail) {
    const element = node('div', '', 'about-card');
    const copy = node('div');
    copy.append(node('h3', t(title)), node('p', t(detail)));
    element.append(icon(symbol, node), copy);
    return element;
  }

  const page = node('article', '', 'about-editorial');
  const intro = node('header', '', 'about-intro');
  const name = node('h1');
  const cursor = node('span', '_');
  cursor.setAttribute('aria-hidden', 'true');
  name.append(node('span', 'C'), ' Lab', cursor);
  intro.append(node('p', 'C LAB / ABOUT', 'about-kicker'), name,
    node('p', t('aboutTagline'), 'about-tagline'), node('p', t('aboutSummary'), 'about-summary'));

  const metrics = node('dl', '', 'about-metrics');
  for (const [count, label] of [[exercises.length, 'exercises'], [levels.length, 'aboutLevelsLabel'], [tracks.length, 'aboutCircuitsLabel']]) {
    const metric = node('div');
    metric.append(node('dt', t(label)), node('dd', String(count)));
    metrics.append(metric);
  }
  const origin = section('aboutOriginTitle');
  origin.append(node('p', t('aboutOriginBody')));

  const usage = section('aboutUsageTitle');
  const instructions = node('ol', '', 'about-instructions');
  for (const [symbol, key] of [['list', 'Choose'], ['code', 'Write'], ['play', 'Run'], ['bulb', 'Learn']]) {
    const item = node('li');
    item.append(card(symbol, 'about' + key, 'about' + key + 'Body'));
    instructions.append(item);
  }

  const levelSection = node('section', '', 'about-subsection');
  const levelRows = node('ul', '', 'about-level-rows');
  levels.forEach((level, index) => {
    const number = String(index).padStart(2, '0');
    const row = node('li');
    const copy = node('div', '', 'about-level-copy');
    const count = exercises.filter(exercise => exercise.level === level).length;
    copy.append(node('h4', t('aboutLevelName', {number, title: t('aboutLevel' + index)})),
      node('p', t('aboutLevelBody' + index)), node('span', t('homeExercises', {count}) + '.', 'about-level-count'));
    row.append(node('span', number, 'about-level-number'), copy);
    row.firstElementChild.setAttribute('aria-hidden', 'true');
    levelRows.append(row);
  });
  levelSection.append(node('h3', t('aboutUnderstandLevels')), node('p', t('aboutLevelsBody')), levelRows);

  const circuitSection = node('section', '', 'about-subsection');
  const circuit = node('div', '', 'about-circuit');
  circuit.append(card('clock', 'aboutCircuitTitle', 'aboutCircuitBody'));
  const sequence = node('ol', '', 'about-sequence');
  const circuitSize = tracks[0]?.exercises.length ?? 0;
  for (let number = 1; number <= circuitSize; number++) {
    const item = node('li');
    const tile = node('span', '', 'about-challenge-tile');
    tile.append(icon('code', node), node('span', t('aboutChallengeNumber', {number})));
    item.append(tile);
    if (number < circuitSize) {
      const arrow = node('span', '→', 'about-sequence-arrow');
      arrow.setAttribute('aria-hidden', 'true');
      item.append(arrow);
    }
    sequence.append(item);
  }
  const circuitCount = tracks.length === 9 ? t('aboutNine') : tracks.length;
  circuit.append(sequence, node('p', t('aboutCircuitsFooter', {count: circuitCount}), 'about-circuit-note'));
  circuitSection.append(node('h3', t('aboutWhatCircuits')), node('p', t('aboutCircuitsBody')), circuit);
  usage.append(instructions, levelSection, circuitSection);

  const resources = section('aboutResourcesTitle');
  const resourceGrid = node('div', '', 'about-grid');
  for (const [symbol, key] of [['bulb', 'Hints'], ['code', 'Pseudocode'], ['monitor', 'Visual'], ['terminal', 'Terminal'], ['layers', 'Challenges'], ['bars', 'Progress']]) {
    resourceGrid.append(card(symbol, 'about' + key, 'about' + key + 'Body'));
  }
  resources.append(resourceGrid);

  const norm = node('section', '', 'about-subsection about-norm');
  const normCards = node('div', '', 'about-norm-cards');
  for (const [symbol, key] of [['code', 'Why'], ['list', 'Checks'], ['terminal', 'How']]) {
    normCards.append(card(symbol, 'normAbout' + key, 'normAbout' + key + 'Body'));
  }
  norm.append(node('h3', t('normAboutTitle')), node('p', t('normAboutIntro')), normCards);
  resources.append(norm);

  const engine = section('aboutEngineTitle');
  const technologies = node('ul', '', 'about-technologies');
  for (const tech of ['C', 'JavaScript', 'WebAssembly', 'Web Workers', 'CodeMirror 6', 'HTML & CSS']) technologies.append(node('li', tech));
  engine.append(node('p', t('aboutEngineBody')), technologies);

  const independent = node('section', '', 'about-section about-independent');
  const logo = link('', 'https://github.com/tmlyyy/c-lab', 'about-github');
  logo.setAttribute('aria-label', 'GitHub');
  logo.append(icon('github', node));
  const identity = node('div');
  const credits = node('p');
  credits.append(t('aboutBuiltBy') + ' ', node('strong', 'tmlyyy'), t('aboutWithAI'));
  const links = node('ul', '', 'about-links');
  for (const [label, url] of [
    ['GitHub', 'https://github.com/tmlyyy/c-lab'],
    [t('aboutMIT'), './LICENSE'],
    [t('aboutThirdParty'), './THIRD_PARTY_NOTICES.md'],
  ]) {
    const item = node('li');
    item.append(link(label, url));
    links.append(item);
  }
  links.append(node('li', t('aboutAffiliation')));
  identity.append(node('h2', t('aboutIndependentTitle')), credits, node('p', t('aboutIndependentBody')), links);
  independent.append(logo, identity);
  const slogan = node('p', 'Learn. Code. Test. Repeat.', 'about-closing');
  slogan.lang = 'en';
  page.append(intro, metrics, origin, usage, resources, engine, independent, slogan);
  return page;
}
