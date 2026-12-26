import {countColumn, Prec, EditorState, EditorSelection, StateEffect, StateField, Transaction} from '@codemirror/state';
import {Decoration, EditorView, drawSelection, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers} from '@codemirror/view';
import {
  defaultKeymap, history, historyKeymap, undo, redo, isolateHistory, indentLess, indentMore, temporarilySetTabFocusMode,
} from '@codemirror/commands';
import {cpp} from '@codemirror/lang-cpp';
import {bracketMatching, HighlightStyle, indentOnInput, indentUnit, syntaxHighlighting} from '@codemirror/language';
import {closeBrackets, closeBracketsKeymap} from '@codemirror/autocomplete';
import {tags} from '@lezer/highlight';

const colors = HighlightStyle.define([
  {tag: [tags.keyword, tags.typeName, tags.meta], color: '#e4b7ff'},
  {tag: [tags.string, tags.character], color: '#a8e8bd'},
  {tag: [tags.number, tags.bool], color: '#ffc68c'},
  {tag: tags.comment, color: '#aeb2bd'},
  {tag: tags.operator, color: '#aabdfd'},
  {tag: tags.function(tags.variableName), color: '#a5e5ed'},
]);

const theme = EditorView.theme({
  '&': {height: '100%', width: '100%', backgroundColor: 'var(--editor)', color: 'var(--fg)'},
  '&.cm-focused': {outline: 'none'},
  '.cm-scroller': {fontFamily: 'var(--mono)', fontSize: '.9rem', lineHeight: '1.58'},
  '.cm-content': {paddingBlock: '15px', caretColor: 'var(--editor-caret)'},
  '.cm-line': {paddingInline: '13px'},
  '.cm-cursor': {borderLeft: '3px solid var(--editor-caret)', marginLeft: '-1px'},
  '.cm-gutters': {backgroundColor: 'var(--editor)', color: 'var(--muted)', borderRight: '1px solid var(--line-muted)'},
  '.cm-lineNumbers .cm-gutterElement': {minWidth: '40px', paddingInline: '8px'},
  '.cm-activeLine': {backgroundColor: 'var(--editor-active)'},
  '.cm-activeLineGutter': {backgroundColor: 'var(--editor-active)', color: 'var(--fg)', boxShadow: 'inset 3px 0 var(--accent)'},
  '.cm-matchingBracket': {backgroundColor: '#45534066', outline: '1px solid var(--green)'},
  '.cm-nonmatchingBracket': {backgroundColor: '#552d3766', outline: '1px solid var(--rose)'},
}, {dark: true});

const styleMarks = StateEffect.define();
const markedLines = StateField.define({
  create: () => Decoration.none,
  update(marks, transaction) {
    if (transaction.docChanged) marks = Decoration.none;
    for (const effect of transaction.effects) {
      if (!effect.is(styleMarks)) continue;
      marks = Decoration.set(effect.value
        .filter(line => line > 0 && line <= transaction.state.doc.lines)
        .map(line => Decoration.line({class: 'cm-norm-issue'}).range(transaction.state.doc.line(line).from)), true);
    }
    return marks;
  },
  provide: field => EditorView.decorations.from(field),
});

function tab(view) {
  const state = view.state;
  if (state.readOnly) return false;
  if (state.selection.ranges.some(range => !range.empty)) return indentMore(view);

  view.dispatch({...state.replaceSelection('\t'), annotations: [Transaction.userEvent.of('input'), isolateHistory.of('full')]});
  return true;
}

export function createCodeEditor(parent, {onChange, onCursor}) {
  let activeFile;
  const documents = new Map();
  const view = new EditorView({parent});
  const extensions = [
    cpp(),
    markedLines,
    EditorState.tabSize.of(4),
    indentUnit.of('\t'),
    lineNumbers(),
    highlightActiveLineGutter(),
    highlightActiveLine(),
    drawSelection({cursorBlinkRate: 0}),
    bracketMatching(),
    indentOnInput(),
    closeBrackets(),
    history(),
    // Some layouts report a lowercase z with Shift held. Match the modifier
    // before CodeMirror tries its unshifted character binding.
    Prec.highest(EditorView.domEventHandlers({keydown: handleHistory})),
    syntaxHighlighting(colors),
    theme,
    keymap.of([
      {key: 'Tab', run: tab, shift: indentLess},
      {key: 'Escape', run: temporarilySetTabFocusMode},
      ...closeBracketsKeymap,
      ...defaultKeymap.filter(binding => binding.key !== 'Mod-Enter'),
      ...historyKeymap,
    ]),
    EditorView.updateListener.of(update => {
      if (update.docChanged) onChange(update.state.doc.toString());
      if (update.selectionSet || update.docChanged) reportCursor();
    }),
  ];

  function reportCursor() {
    const cursor = view.state.selection.main.head;
    const line = view.state.doc.lineAt(cursor);
    onCursor(line.number, countColumn(line.text.slice(0, cursor - line.from), view.state.tabSize) + 1);
  }

  function handleHistory(event) {
    if (view.state.readOnly || event.defaultPrevented || event.isComposing || event.altKey ||
        !(event.ctrlKey || event.metaKey)) return false;
    const key = event.key.toLowerCase();
    if (key !== 'z' && !(key === 'y' && !event.shiftKey)) return false;
    event.preventDefault();
    const command = event.shiftKey || key === 'y' ? redo : undo;
    command(view);
    if (!view.hasFocus) view.focus();
    return true;
  }

  return {
    open(key, code, label, readOnly) {
      if (activeFile) {
        documents.set(activeFile, {
          state: view.state,
          left: view.scrollDOM.scrollLeft,
          top: view.scrollDOM.scrollTop,
        });
      }
      activeFile = key;
      const saved = documents.get(key);
      const cached = saved?.state.doc.toString() === code;
      view.setState(cached ? saved.state : EditorState.create({
        doc: code,
        extensions: [
          ...extensions,
          EditorState.readOnly.of(readOnly),
          EditorView.editable.of(!readOnly),
          EditorView.contentAttributes.of({
            'aria-label': label,
            'aria-describedby': 'editor-shortcuts',
            autocapitalize: 'off',
            autocorrect: 'off',
            spellcheck: 'false',
          }),
        ],
      }));
      view.scrollDOM.scrollLeft = cached ? saved.left : 0;
      view.scrollDOM.scrollTop = cached ? saved.top : 0;
      reportCursor();
    },
    focus() { view.focus(); },
    handleHistory,
    text() {
      return view.state.doc.toString();
    },
    context() {
      const {doc, selection} = view.state;
      const range = selection.main;
      return {
        selected: !range.empty,
        code: range.empty ? doc.lineAt(range.head).text.trim() : doc.sliceString(range.from, range.to).trim(),
      };
    },
    showNorm(enabled, lines = []) {
      parent.classList.toggle('norm-active', enabled);
      view.dispatch({effects: styleMarks.of(enabled ? [...new Set(lines)] : [])});
    },
    goTo(line, column, visualColumn = false) {
      const row = view.state.doc.line(Math.max(1, Math.min(line, view.state.doc.lines)));
      let offset = Math.min(row.length, Math.max(0, column - 1));
      if (visualColumn) {
        offset = 0;
        let width = 0;
        for (const char of row.text) {
          if (width >= column - 1) break;
          width += char === '\t' ? view.state.tabSize - width % view.state.tabSize : 1;
          offset += char.length;
        }
      }
      const position = row.from + offset;
      view.dispatch({selection: EditorSelection.cursor(position), effects: EditorView.scrollIntoView(position, {y: 'center'})});
      view.focus();
    },
    reset(code) {
      view.dispatch({changes: {from: 0, to: view.state.doc.length, insert: code}, selection: {anchor: 0}, scrollIntoView: true});
      view.focus();
    },
  };
}
