import {diagnosticKey} from './i18n.mjs';

const concept = (match, example, en, pt) => ({match, example, text: {en, 'pt-BR': pt}});
const concepts = [
  concept(/write|stdout|sa[ií]da|imprim|print/i, 'write(1, "Hi\\n", 3);',
    ['Print with write', 'Pass the output destination, the starting address, and the number of characters. The value 1 sends text to standard output.'],
    ['Escreva com write', 'Passe o destino, o endereço de onde começa o texto e a quantidade de caracteres. O valor 1 envia o texto à saída padrão.']),
  concept(/\\0|null.terminat|terminador|fim.*(texto|string)/i, "text[i] != '\\0'",
    ['End of a string', 'C strings end with a zero character. Stop reading when you reach it, before you access the next position.'],
    ['Fim de uma string', 'Strings em C terminam com um caractere zero. Pare de ler ao encontrá-lo, antes de acessar a próxima posição.']),
  concept(/\\n|newline|quebra/i, 'write(1, "\\n", 1);',
    ['A new line', 'Use \\n to move to the next line. The tests compare newlines along with the text.'],
    ['Uma nova linha', 'Use \\n para ir à próxima linha. Os testes conferem as quebras junto com o texto.']),
  concept(/\b(ac|av|argc|argv)\b|argument/i, 'if (ac > 1)\n\twrite(1, av[1], 1);',
    ['Command-line arguments', 'ac counts the command name and its arguments. Check the count before reading av[1], the first argument after the name.'],
    ['Argumentos de linha de comando', 'ac conta o nome do comando e os argumentos. Confira esse número antes de ler av[1], o primeiro argumento depois do nome.']),
  concept(/\b(malloc|calloc|sizeof|free)\b|mem[oó]ria|memory|alloc/i, 'int\t*values;\n\nvalues = malloc(count * sizeof(*values));',
    ['Allocate and release memory', 'Reserve enough space for every item and check that the pointer is not null. Release the allocation with free when you own it and no longer need it.'],
    ['Aloque e libere memória', 'Reserve espaço para todos os itens e confira se o ponteiro não é nulo. Use free quando você for responsável pela memória e já tiver terminado de usá-la.']),
  concept(/ponteiro|pointer|address|endere[cç]|\*\w+|(?:^|[^&])&\s*\w/i, 'int\tvalue;\nint\t*reading;\n\nvalue = 9;\nreading = &value;',
    ['Pointers and addresses', 'The & operator gets an address. The * operator reads or changes the value at that address. Check that a pointer is valid before dereferencing it.'],
    ['Ponteiros e endereços', 'O operador & pega um endereço. O operador * lê ou altera o valor nesse endereço. Confira se o ponteiro é válido antes de usá-lo.']),
  concept(/\b(while|for)\b|la[cç]o|loop|repet|increment|\+\+|--/i, 'while (i < count)\n{\n\ti++;\n}',
    ['Loops need a stopping condition', 'Track what changes on every iteration. Make sure the next iteration eventually reaches the end of the range.'],
    ['Laços precisam de uma condição de parada', 'Acompanhe o que muda a cada volta. Confira se o próximo passo vai chegar ao fim do intervalo.']),
  concept(/\b(return|void|main)\b|retorn|devol|signature|assinatura/i, 'int\ttotal;\n\ntotal = session_units(3, 4, 2);',
    ['Return values', 'A function sends a value back with return. A void function can carry out its work without returning a value.'],
    ['Valores de retorno', 'Uma função devolve um valor com return. Uma função void pode fazer o trabalho sem devolver um valor.']),
  concept(/\b(if|else)\b|=|&&|\|\||condi[cç]|compar|igual/i, 'if (value == 0)\n\treturn (1);',
    ['Compare or assign', 'Use == to check equality and = to assign. Use && when both conditions must be true and || when either can be true.'],
    ['Compare ou atribua', 'Use == para conferir igualdade e = para atribuir. Use && quando as duas condições precisarem valer e || quando qualquer uma bastar.']),
  concept(/\b(array|index|[ií]ndice)\b|\[\w+\]|posi[cç]/i, 'values[0]',
    ['Array indexes start at zero', 'For count items, the valid positions run from zero through count minus one. Check the boundary before reading another item.'],
    ['Índices de array começam em zero', 'Para count itens, as posições válidas vão de zero até count menos um. Confira o limite antes de ler outro item.']),
];

const answers = {
  en: {
    intro: 'A place to start', passed: 'This test passed.', compare: 'Compare the first difference in the two results.',
    noResult: 'Run a test first, then use its result to find the next change.',
    fallback: 'Try a question about a C concept or select a line, such as a loop, an argument, or a pointer.',
  },
  'pt-BR': {
    intro: 'Por onde começar', passed: 'Este teste passou.', compare: 'Compare a primeira diferença entre os dois resultados.',
    noResult: 'Rode um teste e use o resultado para encontrar o próximo ajuste.',
    fallback: 'Pergunte sobre um conceito de C ou selecione uma linha, como um laço, argumento ou ponteiro.',
  },
};

export function answerQuestion({locale, t, question, intent, code, content, result, test, error}) {
  const local = answers[locale];
  if (intent === 'start') return [local.intro, content.hints[0]];
  if (intent === 'error') {
    if (error) return [t(error.key, error.values), t(error.detailKey || diagnosticKey(error.detail ?? ''))];
    if (!result) return [t('tests'), local.noResult];
    if (result.passed) return [t('tests'), local.passed];
    if (result.error) return [t('tests'), t(result.error.key, result.error.values)];
    return [t('tests'), local.compare, t('expected') + ': ' + test.expected + '\n' + t('actual') + ': ' + result.actual];
  }
  const match = concepts.find(item => item.match.test(question)) ??
    (intent === 'code' ? concepts.find(item => item.match.test(code)) : undefined);
  return match ? [...match.text[locale], match.example] : [t('helpTitle'), local.fallback];
}
