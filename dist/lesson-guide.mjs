// Indented reasoning and demonstration frames share the layout of the original study guide.
const keywords = new Set([
  'ALOQUE', 'ATÉ', 'ENQUANTO', 'ESCOLHA', 'ESCREVA', 'PARA', 'PARE',
  'RECEBA', 'REPITA', 'RETORNE', 'SE', 'SENÃO', 'TERMINE',
  'ALLOCATE', 'UNTIL', 'WHILE', 'CHOOSE', 'WRITE', 'FOR', 'STOP',
  'RECEIVE', 'REPEAT', 'RETURN', 'IF', 'ELSE', 'FINISH',
]);

export function renderIndentedPseudocode(container, source, {node, t}) {
  const block = node('div', '', 'pilot-pseudocode');
  for (const line of source.split('\n')) {
    if (!line.trim()) {
      block.append(node('div', '', 'pilot-pseudo-spacer'));
      continue;
    }
    const row = node('div', '', 'pilot-pseudo-line');
    const statement = line.trimStart();
    row.style.setProperty('--depth', (line.length - statement.length) / 4);
    let offset = 0;
    for (const match of statement.matchAll(/[A-ZÀ-Ü]+/g)) {
      if (!keywords.has(match[0])) continue;
      row.append(statement.slice(offset, match.index), node('strong', match[0], 'pilot-pseudo-token'));
      offset = match.index + match[0].length;
    }
    row.append(statement.slice(offset));
    block.append(row);
  }
  container.append(node('h2', t('pseudocode')), node('p', t('indentGuide'), 'pilot-pseudo-intro'), block);
}

export function renderExampleTrace(container, guide, index, changeStep, focus, {node, button, local, t}) {
  const step = guide.steps[index];
  function cells(values, active) {
    const row = node('div', '', 'pilot-cells');
    values.forEach((value, position) => {
      const highlighted = active.includes(position);
      const cell = node('span', '', highlighted ? 'pilot-cell active' : 'pilot-cell');
      if (highlighted) cell.setAttribute('aria-current', 'step');
      cell.append(node('small', String(position)), node('span', value === ' ' ? '␣' : String(value)));
      row.append(cell);
    });
    return row;
  }
  function field(label, value, current = []) {
    if (Array.isArray(value)) return [node('span', label, 'pilot-trace-label'), cells(value, current)];
    const content = typeof value === 'boolean' ? t(value ? 'conditionTrue' : 'conditionFalse') : String(value);
    return [node('span', label, 'pilot-trace-label'), node('pre', content.replaceAll('\n', '↵'), 'pilot-trace-output')];
  }

  const back = button(t('previous'), 'button secondary compact', () => changeStep(-1, 'previous'));
  const next = button(t('nextStep'), 'button secondary compact', () => changeStep(1, 'next'));
  back.disabled = index === 0;
  next.disabled = index === guide.steps.length - 1;
  const controls = node('div', '', 'pilot-trace-controls');
  controls.append(back, node('span', t('guidePosition', {step: index + 1, total: guide.steps.length})), next);

  const detail = node('p', local(step.text), 'pilot-step-description');
  detail.setAttribute('role', 'status');
  const contents = node('div', '', 'pilot-frame');
  if (step.fields) {
    const [activeRow, activeIndex] = step.active ?? [];
    const scalars = node('div', '', 'pilot-scalars');
    for (const [label, value] of Object.entries(step.fields)) {
      const active = label === activeRow || (label === 'right' && activeRow === 'left') ? [activeIndex] : [];
      if (Array.isArray(value) || label === 'stdout') {
        contents.append(...field(label, value, active));
      } else {
        const item = node('div', '', typeof value === 'boolean' ? 'pilot-condition' : '');
        item.append(...field(label, value));
        scalars.append(item);
      }
    }
    if (scalars.childElementCount) contents.append(scalars);
  } else {
    const active = Array.isArray(step.active) ? step.active : [step.active];
    contents.append(
      ...field(typeof guide.row === 'string' ? guide.row : local(guide.row), guide.cells, active),
      ...field(local(guide.outputLabel), step.output),
    );
  }
  container.append(node('h2', local(guide.title)), contents, detail, controls,
    node('p', t('referenceDemo'), 'pilot-reference'));
  if (focus === 'previous' || focus === 'next') {
    const requested = focus === 'previous' ? back : next;
    (requested.disabled ? (requested === back ? next : back) : requested).focus({preventScroll: true});
  }
}
