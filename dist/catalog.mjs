import level0 from './lessons/level-0.mjs';
import level1 from './lessons/level-1.mjs';
import level2 from './lessons/level-2.mjs';
import level3 from './lessons/level-3.mjs';
import {traces} from './lessons/legacy-traces.mjs';

const localized = (en, pt) => ({en, 'pt-BR': pt});
const starterProgram = '#include <unistd.h>\n\nint\tmain(int ac, char **av)\n{\n\treturn (0);\n}\n';
const logEntryHeader = "#ifndef LOG_ENTRY_H\n# define LOG_ENTRY_H\n\nstruct log_entry\n{\n\tint\t\t\t\t\tvalue;\n\tstruct log_entry\t*next;\n};\n\n#endif\n";

const topics = {
  output: localized('Output', 'Saída'),
  operators: localized('Operators', 'Operadores'),
  conditions: localized('Conditionals', 'Condicionais'),
  loops: localized('Loops', 'Laços'),
  characters: localized('Characters', 'Caracteres'),
  strings: localized('Strings', 'Strings'),
  arrays: localized('Arrays', 'Arrays'),
  functions: localized('Functions', 'Funções'),
  pointers: localized('Pointers', 'Ponteiros'),
  memory: localized('Memory', 'Memória'),
  algorithms: localized('Algorithms', 'Algoritmos'),
  structures: localized('Data structures', 'Estruturas de dados'),
};
export {topics};

function cString(text) {
  const bytes = [...new TextEncoder().encode(text)];
  return '"' + bytes.map(byte => '\\' + byte.toString(8).padStart(3, '0')).join('') + '"';
}

function numberCase(name, args, expected, body) {
  return {name, args, expected: String(expected), body, target: 'return'};
}
const name = localized;
const test = (en, pt, args, expected, body) => numberCase(name(en, pt), args, expected, body);
const number = (en, pt, symbol, args, expected) =>
  test(en, pt, args, expected, `lab_number(${symbol}(${args.join(', ')}));`);
const withArray = (values, statement) =>
  `int values[] = {${values.length ? values.join(', ') : '0'}}; ${statement}`;

function exercise({id, level, tags, text, cases, signature, listHeader, allowed = [], includes = '', ...options}) {
  const file = id + '.c';
  const header = listHeader ? logEntryHeader : undefined;
  const headerName = header ? 'log_entry.h' : undefined;
  const functionSignature = signature?.replace(/ (?=\**[a-z_][a-z_0-9]*\()/, '\t');
  const initial = signature
    ? includes + (header ? '#include "log_entry.h"\n' : '') + (includes || header ? '\n' : '') +
      functionSignature + '\n{\n' +
      (signature.startsWith('void ') ? '' : '\treturn (0);\n') + '}\n'
    : starterProgram;
  return {
    id, file, level, tags, text, cases, signature: functionSignature, header, headerName, allowed, starter: initial,
    kind: signature ? 'function' : 'program',
    ...options,
  };
}

const entries = [
  exercise({
    id: 'lab_ready', level: 'starter', tags: ['output'], allowed: ['write'],
    text: localized({
      title: 'Bench ready',
      description: 'Print the lab status exactly as shown. The line must end with a newline, and the message must stay the same when the program receives command-line arguments.',
      rules: ['Write to standard output.', 'Match the capitalization and the trailing newline.'],
      hints: ['Use write to send text to standard output.', 'The message has 15 characters before the newline.', 'Append a newline to the string and include it in the length you pass to write.'],
      steps: ['Choose the message.', 'Count the characters, including the newline.', 'Write the entire line to standard output.'],
    }, {
      title: 'Bancada pronta',
      description: 'Imprima o status do laboratório exatamente como no exemplo. Termine com uma quebra de linha e mantenha a mesma mensagem mesmo quando o programa receber argumentos.',
      rules: ['Escreva na saída padrão.', 'Respeite as maiúsculas e a quebra de linha no final.'],
      hints: ['Use write para enviar texto à saída padrão.', 'A mensagem tem 15 caracteres antes da quebra de linha.', 'Acrescente a quebra de linha à string e conte-a no tamanho que passar para write.'],
      steps: ['Separe a mensagem.', 'Conte os caracteres, incluindo a quebra.', 'Escreva a linha inteira na saída padrão.'],
    }),
    cases: [
      {name: name('No arguments', 'Sem argumentos'), args: [], expected: 'Lab bench ready\n', target: 'stdout'},
      {name: name('With a note', 'Com um argumento'), args: ['check'], expected: 'Lab bench ready\n', target: 'stdout'},
      {name: name('With two notes', 'Com dois argumentos'), args: ['check', 'again'], expected: 'Lab bench ready\n', target: 'stdout'},
    ],
  }),
  exercise({
    id: 'session_units', level: 'starter', tags: ['operators', 'functions'],
    signature: 'int session_units(int stations, int per_station, int setup)',
    text: localized({
      title: 'Workshop supplies',
      description: 'Every station needs the same number of units. The workshop also needs a one-time setup supply. Return the total number of units to prepare.',
      rules: ['All three parameters are integers from 0 to 100.', 'Count setup once, including when there are zero stations.'],
      hints: ['Find the total used by all stations first.', 'Multiplication gives the number of stations times the units at each station.', 'Add the setup units to that result.'],
      steps: ['Multiply stations by per_station.', 'Add setup.', 'Return the total.'],
    }, {
      title: 'Material para a oficina',
      description: 'Cada estação precisa da mesma quantidade de unidades. A preparação da oficina usa ainda uma quantidade fixa. Devolva o total de unidades necessárias.',
      rules: ['Os três parâmetros são inteiros de 0 a 100.', 'Conte a preparação uma única vez, inclusive quando houver zero estações.'],
      hints: ['Calcule primeiro o total usado pelas estações.', 'Multiplique o número de estações pelas unidades de cada uma.', 'Some as unidades de preparação ao resultado.'],
      steps: ['Multiplique stations por per_station.', 'Some setup.', 'Devolva o total.'],
    }),
    cases: [
      number('Three stations', 'Três estações', 'session_units', [3, 4, 2], 14),
      number('Setup only', 'Só preparação', 'session_units', [0, 5, 3], 3),
      number('No setup', 'Sem preparação', 'session_units', [8, 2, 0], 16),
      number('All zero', 'Tudo zerado', 'session_units', [0, 0, 0], 0),
    ],
  }),
  exercise({
    id: 'spare_slots', level: 'starter', tags: ['conditions', 'operators'],
    signature: 'int spare_slots(int capacity, int occupied)',
    text: localized({
      title: 'Tray capacity',
      description: 'A lab tray has a fixed number of slots. Return how many slots are still available. If the reported occupancy exceeds the capacity, return zero.',
      rules: ['Both values are non-negative integers up to 1000.'],
      hints: ['Subtract the occupied slots from the capacity.', 'A negative difference means the occupancy is above capacity.', 'Return zero when the difference is negative.'],
      steps: ['Compare occupied and capacity.', 'If there is no available slot, return zero.', 'Otherwise return the difference.'],
    }, {
      title: 'Espaços na bandeja',
      description: 'Uma bandeja tem um número fixo de espaços. Devolva quantos ainda podem ser usados. Se a ocupação informada passar da capacidade, devolva zero.',
      rules: ['Os dois valores são inteiros não negativos de até 1000.'],
      hints: ['Subtraia os espaços ocupados da capacidade.', 'Uma diferença negativa indica que a ocupação passou da capacidade.', 'Devolva zero quando a diferença for negativa.'],
      steps: ['Compare occupied e capacity.', 'Se não houver espaço disponível, devolva zero.', 'Caso contrário, devolva a diferença.'],
    }),
    cases: [
      number('Some slots used', 'Alguns espaços ocupados', 'spare_slots', [8, 3], 5),
      number('Empty tray', 'Bandeja vazia', 'spare_slots', [4, 0], 4),
      number('Full tray', 'Bandeja cheia', 'spare_slots', [3, 3], 0),
      number('Over capacity', 'Acima da capacidade', 'spare_slots', [3, 5], 0),
    ],
  }),
  exercise({
    id: 'cooling_band', level: 'starter', tags: ['conditions'],
    signature: 'int cooling_band(int value, int low, int high)',
    text: localized({
      title: 'Cooling bands',
      description: 'Classify a chamber reading against its operating range. Return -1 below the range, 0 inside it, and 1 above it.',
      rules: ['low is less than or equal to high.', 'A reading equal to either limit is inside the range.'],
      hints: ['Compare the reading to the lower bound first.', 'Use a strict comparison for the upper bound as well.', 'If neither comparison applies, return zero.'],
      steps: ['Check whether value is below low.', 'Check whether value is above high.', 'Return zero for the remaining readings.'],
    }, {
      title: 'Faixa de resfriamento',
      description: 'Classifique a leitura de uma câmara pela faixa de operação. Devolva -1 abaixo da faixa, 0 dentro dela e 1 acima dela.',
      rules: ['low é menor ou igual a high.', 'Uma leitura igual a qualquer limite está dentro da faixa.'],
      hints: ['Compare primeiro a leitura com o limite inferior.', 'Use uma comparação estrita também para o limite superior.', 'Se nenhuma das comparações valer, devolva zero.'],
      steps: ['Confira se value está abaixo de low.', 'Confira se value está acima de high.', 'Devolva zero nos casos restantes.'],
    }),
    cases: [
      number('Below range', 'Abaixo da faixa', 'cooling_band', [-2, 0, 10], -1),
      number('At lower limit', 'No limite inferior', 'cooling_band', [0, 0, 10], 0),
      number('At upper limit', 'No limite superior', 'cooling_band', [10, 0, 10], 0),
      number('Above range', 'Acima da faixa', 'cooling_band', [11, 0, 10], 1),
      number('Single permitted value', 'Faixa de um único valor', 'cooling_band', [3, 3, 3], 0),
    ],
  }),
  exercise({
    id: 'pulse_total', level: 'starter', tags: ['loops', 'operators'],
    signature: 'int pulse_total(int rounds)',
    text: localized({
      title: 'Pulse counter',
      description: 'A device sends two pulses in round one, four in round two, and two more than before in every following round. Return the accumulated number of pulses after the given number of rounds.',
      rules: ['rounds is an integer from 0 to 100.', 'Zero rounds produce zero pulses.'],
      hints: ['Keep a running total that begins at zero.', 'At round i, the device sends 2 times i pulses.', 'Update the total in every round, including the final one.'],
      steps: ['Set the total to zero.', 'Visit the rounds from 1 through rounds.', 'Add the current round’s pulses to the total and return the accumulated value.'],
    }, {
      title: 'Contador de pulsos',
      description: 'Um aparelho envia dois pulsos na primeira rodada, quatro na segunda e dois a mais a cada rodada seguinte. Devolva o total acumulado em rounds rodadas.',
      rules: ['rounds é um inteiro de 0 a 100.', 'Com zero rodadas, o total é zero.'],
      hints: ['Guarde um total que começa em zero.', 'Na rodada i, o aparelho envia 2 vezes i pulsos.', 'Atualize o total em todas as rodadas, incluindo a última.'],
      steps: ['Comece com o total em zero.', 'Passe pelas rodadas de 1 até rounds.', 'Some os pulsos de cada rodada e devolva o valor acumulado.'],
    }),
    cases: [
      number('Three rounds', 'Três rodadas', 'pulse_total', [3], 12),
      number('Zero rounds', 'Zero rodadas', 'pulse_total', [0], 0),
      number('One round', 'Uma rodada', 'pulse_total', [1], 2),
      number('Full sequence', 'Sequência completa', 'pulse_total', [100], 10100),
    ],
  }),
  exercise({
    id: 'sample_label', level: 'core', tags: ['characters', 'conditions'],
    signature: 'int sample_label(char mark)',
    text: localized({
      title: 'Sample labels',
      description: 'Classify the first character of a lab label. Return 2 for a letter between A and F, 1 for an ASCII digit, and 0 for any other character.',
      rules: ['The input is one ASCII character.', 'The range A through F is uppercase only.'],
      hints: ['A C character can be compared to another character.', "Use two comparisons to check whether mark lies between 'A' and 'F'.", "Use the same pattern for '0' through '9'."],
      steps: ['Check the uppercase label range.', 'Check the digit range.', 'Return zero for everything else.'],
    }, {
      title: 'Rótulos de amostras',
      description: 'Classifique o primeiro caractere de um rótulo. Devolva 2 para letras de A a F, 1 para dígitos ASCII e 0 para qualquer outro caractere.',
      rules: ['A entrada é um caractere ASCII.', 'O intervalo de A a F inclui somente maiúsculas.'],
      hints: ['Em C, você pode comparar um caractere com outro.', "Use duas comparações para verificar se mark está entre 'A' e 'F'.", "Use o mesmo formato para verificar o intervalo de '0' a '9'."],
      steps: ['Confira o intervalo das letras maiúsculas.', 'Confira o intervalo dos dígitos.', 'Devolva zero nos outros casos.'],
    }),
    cases: [
      test('Valid letter', 'Letra válida', ['C'], 2, "lab_number(sample_label('C'));"),
      test('Digit', 'Dígito', ['7'], 1, "lab_number(sample_label('7'));"),
      test('Lowercase letter', 'Letra minúscula', ['c'], 0, "lab_number(sample_label('c'));"),
      test('Outside the range', 'Fora do intervalo', ['G'], 0, "lab_number(sample_label('G'));"),
      test('Upper letter boundary', 'Última letra válida', ['F'], 2, "lab_number(sample_label('F'));"),
    ],
  }),
  exercise({
    id: 'label_segments', level: 'core', tags: ['strings', 'loops'],
    signature: 'int label_segments(const char *label)',
    text: localized({
      title: 'Label segments',
      description: 'A batch label uses hyphens to separate its parts. Count the non-empty parts. Leading, trailing or repeated hyphens leave empty parts that should be skipped.',
      rules: ['label points to a valid null-terminated string of up to 100 ASCII characters.', 'A hyphen is the only separator.'],
      hints: ['Walk through the string until the terminating zero.', 'Count a part when its first non-hyphen character appears.', 'That happens at index zero or immediately after a hyphen.'],
      steps: ['Start at the first character with a count of zero.', 'Increment the count when a non-hyphen begins a part.', 'Return the count at the end of the string.'],
    }, {
      title: 'Partes de um rótulo',
      description: 'Um rótulo de lote usa hífens para separar suas partes. Conte as partes que têm conteúdo. Ignore as partes vazias criadas por hífens no início, no fim ou em sequência.',
      rules: ['label aponta para uma string válida de até 100 caracteres ASCII, terminada em zero.', 'O hífen é o único separador.'],
      hints: ['Percorra a string até chegar ao zero final.', 'Conte uma parte ao encontrar o primeiro caractere dela que não seja hífen.', 'Isso acontece no índice zero ou logo depois de um hífen.'],
      steps: ['Comece no primeiro caractere com o contador zerado.', 'Some um quando um caractere iniciar uma parte.', 'Devolva o contador ao chegar ao fim da string.'],
    }),
    cases: [
      ['Two parts', 'Duas partes', 'red-blue', 2],
      ['Repeated separators', 'Separadores repetidos', '-lab--02-', 2],
      ['Only separators', 'Só separadores', '---', 0],
      ['Empty label', 'Rótulo vazio', '', 0],
      ['Single part', 'Uma parte', 'sample', 1],
    ].map(([en, pt, input, expected]) =>
      test(en, pt, [input], expected, `lab_number(label_segments(${cString(input)}));`)),
  }),
  exercise({
    id: 'longest_stable_span', level: 'core', tags: ['arrays', 'loops'],
    signature: 'int longest_stable_span(const int *values, int count, int low, int high)',
    text: localized({
      title: 'Stable readings',
      description: 'Find the length of the longest consecutive run of readings inside the inclusive range from low to high. A reading outside the range ends the current run.',
      rules: ['count is between 0 and 100. low is less than or equal to high.', 'Return zero if there are no qualifying readings.'],
      hints: ['Keep two counts: the current run and the longest run seen.', 'Increase the current count when a reading qualifies; reset it otherwise.', 'Update the longest count whenever the current run becomes larger.'],
      steps: ['Set both counts to zero.', 'Read the array in order and update the current run.', 'Keep the largest run and return it.'],
    }, {
      title: 'Leituras estáveis',
      description: 'Encontre o comprimento da maior sequência consecutiva de leituras dentro do intervalo de low a high, incluindo os limites. Uma leitura fora do intervalo encerra a sequência atual.',
      rules: ['count está entre 0 e 100. low é menor ou igual a high.', 'Devolva zero se nenhuma leitura estiver na faixa.'],
      hints: ['Guarde dois contadores: a sequência atual e a maior já vista.', 'Aumente o contador atual se a leitura servir e zere-o no caso contrário.', 'Atualize o maior contador sempre que a sequência atual passar dele.'],
      steps: ['Comece com os dois contadores em zero.', 'Percorra o array e atualize a sequência atual.', 'Guarde e devolva o maior comprimento.'],
    }),
    cases: [
      ['Longest run at the end', 'Maior trecho no fim', [2, 3, 9, 4, 5, 6], 2, 6, 3],
      ['Out of range', 'Fora da faixa', [-2, 7, 8], 0, 6, 0],
      ['All in range', 'Tudo dentro da faixa', [2, 3, 4], 2, 4, 3],
      ['Empty sequence', 'Sequência vazia', [], -1, 1, 0],
      ['Longest run before a drop', 'Maior trecho antes da queda', [2, 3, 4, 9, 2], 2, 6, 3],
      ['Tie between runs', 'Empate entre trechos', [1, 0, 5, 1, 0], 0, 1, 2],
    ].map(([en, pt, values, low, high, result]) => test(en, pt, [values, values.length, low, high], result,
      withArray(values, `lab_number(longest_stable_span(values, ${values.length}, ${low}, ${high}));`))),
  }),
  exercise({
    id: 'limit_reading', level: 'core', tags: ['pointers', 'functions'],
    signature: 'void limit_reading(int *reading, int low, int high)',
    text: localized({
      title: 'Limit a reading',
      description: 'Update the integer at reading. If it is under low, store low; if it is over high, store high. Do nothing for an in-range value or a null pointer.',
      rules: ['low is less than or equal to high.', 'Modify the supplied value in place. The function returns nothing.'],
      hints: ['Check whether reading is null before using the pointer.', 'Read the number through *reading.', 'Assign to *reading when either limit is crossed.'],
      steps: ['Return early for a null pointer.', 'Check the stored value against the limits.', 'Write the correct limit only when necessary.'],
    }, {
      title: 'Ajuste de leitura',
      description: 'Altere o inteiro apontado por reading. Se estiver abaixo de low, guarde low. Se estiver acima de high, guarde high. Preserve valores dentro da faixa e encerre a função se o ponteiro for nulo.',
      rules: ['low é menor ou igual a high.', 'Altere o valor no local fornecido. A função não devolve valor.'],
      hints: ['Confira se reading é nulo antes de usar o ponteiro.', 'Leia o número por meio de *reading.', 'Atribua a *reading quando o valor cruzar algum limite.'],
      steps: ['Encerre cedo se o ponteiro for nulo.', 'Compare o valor guardado com os limites.', 'Escreva o limite correspondente somente quando necessário.'],
    }),
    cases: [
      ...[
        ['Below the minimum', 'Abaixo do mínimo', -4, 0, 5, 0],
        ['Above the maximum', 'Acima do máximo', 8, 0, 5, 5],
        ['Within range', 'Dentro da faixa', 3, 0, 5, 3],
        ['Single valid value', 'Um único valor válido', 7, 2, 2, 2],
      ].map(([en, pt, initial, low, high, after]) => test(en, pt, [initial, low, high], after,
        `int reading = ${initial}; limit_reading(&reading, ${low}, ${high}); lab_number(reading);`)),
      test('Null pointer', 'Ponteiro nulo', [null, 0, 5], 'OK', 'limit_reading(NULL, 0, 5); lab_text("OK");'),
    ].map(item => ({...item, target: 'mutation'})),
  }),
  exercise({
    id: 'copy_adjusted_readings', level: 'advanced', tags: ['memory', 'arrays', 'pointers'],
    validation: {'!input-changed': 'changedInput', '!expected-null': 'expectedNull'},
    signature: 'int *copy_adjusted_readings(const int *values, int count, int offset)',
    allowed: ['malloc', 'free'], includes: '#include <stdlib.h>\n',
    text: localized({
      title: 'Calibrated copy',
      description: 'Allocate a new array containing every reading plus the calibration offset. Return a pointer to the new array. The original array must remain unchanged.',
      rules: ['Return NULL when count is zero or allocation fails.', 'For positive count, values points to count valid integers. There are at most 100 readings.', 'All input values and the offset lie between -1000 and 1000. The caller will free the result.'],
      hints: ['Handle count equal to zero before allocating.', 'Allocate space for count integers using malloc and sizeof.', 'If allocation succeeds, write each adjusted value into the new array.'],
      steps: ['Decide whether you need any memory.', 'Allocate the new array and check the pointer.', 'Copy and adjust every item, then return the new pointer.'],
    }, {
      title: 'Cópia calibrada',
      description: 'Aloque um novo array com cada leitura somada ao ajuste de calibração. Devolva um ponteiro para o novo array e preserve o original.',
      rules: ['Devolva NULL se count for zero ou a alocação falhar.', 'Com count positivo, values aponta para count inteiros válidos. Há no máximo 100 leituras.', 'As leituras e o ajuste vão de -1000 a 1000. Quem chamar a função vai liberar a memória devolvida.'],
      hints: ['Trate o caso count igual a zero antes de alocar.', 'Aloque espaço para count inteiros usando malloc e sizeof.', 'Se a alocação der certo, escreva cada leitura ajustada no novo array.'],
      steps: ['Confira se será preciso alocar memória.', 'Aloque o novo array e verifique o ponteiro.', 'Copie e ajuste cada item, depois devolva o novo ponteiro.'],
    }),
    cases: [
      ['Increase all readings', 'Aumentar as leituras', [7, 2], 3, '[10, 5]'],
      ['Negative offset', 'Ajuste negativo', [2, 0, -4], -3, '[-1, -3, -7]'],
      ['Independent copy with zero offset', 'Cópia independente com ajuste zero', [8], 0, '[8]'],
      ['Empty input', 'Entrada vazia', [], 5, 'NULL'],
    ].map(([en, pt, values, offset, expected]) => test(en, pt, [values, values.length, offset], expected,
      withArray(values, `int *copy = copy_adjusted_readings(values, ${values.length}, ${offset});
      int original[] = {${values.length ? values.join(', ') : '0'}};
      if (copy == values || memcmp(values, original, ${values.length} * sizeof(int))) lab_text("!input-changed");
      else if (copy && !${values.length}) { lab_text("!expected-null"); free(copy); }
      else { lab_ints(copy, ${values.length}); free(copy); }`))),
  }),
  exercise({
    id: 'first_reading_at_least', level: 'advanced', tags: ['algorithms', 'arrays'],
    signature: 'int first_reading_at_least(const int *values, int count, int threshold)',
    text: localized({
      title: 'Find the threshold',
      description: 'Readings are sorted in nondecreasing order. Return the first index whose value is at least the threshold, or -1 if no such index exists. Practice binary search here.',
      rules: ['count is between 0 and 1000. Duplicate readings are allowed.', 'Return the index, starting at zero. The tests check the result; review your code for logarithmic search.'],
      hints: ['Treat the answer as a boundary between two parts of the sorted array.', 'When the middle reading is high enough, keep that position as a possibility and search to its left.', 'When it is too small, continue to the right of the middle.'],
      steps: ['Start with positions from zero up to but excluding count.', 'If the middle value reaches the threshold, move the right limit to the middle. Otherwise start just past the middle.', 'When the limits meet, return the position, or -1 if it is count.'],
    }, {
      title: 'Busca pelo limite',
      description: 'As leituras estão em ordem não decrescente. Devolva o primeiro índice cujo valor seja maior ou igual ao limite, ou -1 se ele não existir. Pratique busca binária neste exercício.',
      rules: ['count está entre 0 e 1000. Leituras repetidas são permitidas.', 'Devolva o índice, contando a partir de zero. Os testes verificam o resultado. Confira no seu código se a busca é logarítmica.'],
      hints: ['Pense na resposta como uma fronteira entre duas partes do array ordenado.', 'Quando a leitura do meio já alcançar o limite, mantenha essa posição como possibilidade e procure à esquerda.', 'Se a leitura do meio for pequena demais, continue à direita.'],
      steps: ['Comece com as posições de zero até antes de count.', 'Se o valor do meio atingir o limite, mova a borda direita até o meio. Caso contrário, comece logo após o meio.', 'Quando as bordas se encontrarem, devolva a posição ou -1 se ela for igual a count.'],
    }),
    cases: [
      ['Threshold repeated', 'Limite repetido', [1, 3, 3, 3, 8], 3, 1],
      ['Between readings', 'Entre leituras', [1, 4, 9], 6, 2],
      ['Lower than all readings', 'Menor que todas as leituras', [2, 4, 6], -1, 0],
      ['No matching reading', 'Nenhuma leitura serve', [2, 4, 6], 7, -1],
      ['Empty sequence', 'Sequência vazia', [], 5, -1],
    ].map(([en, pt, values, threshold, expected]) => test(en, pt, [values, values.length, threshold], expected,
      withArray(values, `lab_number(first_reading_at_least(values, ${values.length}, ${threshold}));`))),
  }),
  exercise({
    id: 'append_log_entry', level: 'advanced', tags: ['structures', 'memory', 'pointers'],
    signature: 'struct log_entry *append_log_entry(struct log_entry *head, int value)',
    listHeader: true,
    includes: '#include <stdlib.h>\n', allowed: ['malloc', 'free'],
    text: localized({
      title: 'Append to the log',
      description: 'Create one new log entry and append it to the end of a singly linked list. Return the head of the resulting list.',
      rules: ['For an empty list, the new entry becomes the head.', 'If allocation fails, return the original head without changing the list.', 'Do not replace or free existing entries. The new entry must have next set to NULL.'],
      hints: ['Try allocating the entry before touching the list.', 'Initialize the new entry before you link it to anything.', 'Walk through the list until the next pointer is null, then attach the entry there.'],
      steps: ['Allocate and initialize the entry.', 'If the original list is empty, return the new entry.', 'Otherwise find the final entry, attach the new one, and return the original head.'],
    }, {
      title: 'Adicionar ao registro',
      description: 'Crie uma entrada e adicione-a ao fim de uma lista simplesmente encadeada. Devolva o início da lista resultante.',
      rules: ['Em uma lista vazia, a nova entrada vira o início.', 'Se a alocação falhar, devolva o início original sem alterar a lista.', 'Preserve as entradas existentes. A nova entrada deve ter next igual a NULL.'],
      hints: ['Tente alocar a entrada antes de tocar na lista.', 'Inicialize a nova entrada antes de conectá-la a qualquer outra.', 'Percorra a lista até encontrar um next nulo e conecte a entrada ali.'],
      steps: ['Aloque e inicialize a entrada.', 'Se a lista original estiver vazia, devolva a nova entrada.', 'Caso contrário, encontre a última entrada, adicione a nova e devolva o início original.'],
    }),
    cases: [
      ['Empty log', 'Registro vazio', [], 8, '[8]'],
      ['One existing entry', 'Uma entrada anterior', [3], 8, '[3, 8]'],
      ['Three existing entries', 'Três entradas anteriores', [1, 2, 3], -1, '[1, 2, 3, -1]'],
      ['Duplicate values', 'Valores repetidos', [4, 4], 4, '[4, 4, 4]'],
    ].map(([en, pt, values, value, expected]) => {
      const size = values.length;
      const nodes = values.map((entry, i) =>
        `{${entry}, ${i + 1 < size ? '&nodes[' + (i + 1) + ']' : 'NULL'}}`).join(', ');
      return test(en, pt, [values, value], expected,
        `struct log_entry nodes[] = {${nodes || '{0, NULL}'}}; struct log_entry *head = ${size ? 'nodes' : 'NULL'};
        struct log_entry *result = append_log_entry(head, ${value});
        int out[${size + 1}]; int kept = !head || result == head;
        struct log_entry *current = result;
        for (int i = 0; current && i < ${size + 1}; ++i) {
          if (i < ${size} && current != &nodes[i]) kept = 0;
          out[i] = current->value;
          if (i == ${size} && !current->next && kept) { lab_ints(out, ${size + 1}); free(current); break; }
          current = current->next;
        }`);
    }),
  }),
];

export const levels = ['starter', 'text', 'core', 'advanced'];
const additions = [level0, level1, level2, level3];
export const exercises = levels.flatMap((level, index) => [
  ...entries.filter(item => item.level === level).map(item => ({...item, trace: traces[item.id]})),
  ...additions[index].map(data => exercise({...data, level})),
]);
export const exerciseById = new Map(exercises.map(item => [item.id, item]));
export const tracks = [
  {id: 'foundations', level: 'starter', title: name('Foundations circuit', 'Circuito de fundamentos'),
    description: name('Work through output, arithmetic, and conditionals.', 'Pratique saída de texto, aritmética e condicionais.'),
    exercises: ['lab_ready', 'session_units', 'cooling_band']},
  {id: 'data', level: 'core', title: name('Data circuit', 'Circuito de dados'),
    description: name('Work with characters, strings, and arrays.', 'Trabalhe com caracteres, strings e arrays.'),
    exercises: ['sample_label', 'label_segments', 'longest_stable_span']},
  {id: 'memory', level: 'advanced', title: name('Memory circuit', 'Circuito de memória'),
    description: name('Practice memory ownership, binary search, and linked lists.', 'Pratique alocação, busca binária e listas encadeadas.'),
    exercises: ['copy_adjusted_readings', 'first_reading_at_least', 'append_log_entry']},
];

for (const [id, level, en, pt, items] of [
  ['first-output', 'starter', 'First outputs', 'Primeiras saídas', ['first_mark', 'argument_ticks', 'echo_framed']],
  ['text-scan', 'text', 'Reading text', 'Leitura de texto', ['visible_width', 'mark_count', 'first_repeat']],
  ['words', 'text', 'Working with words', 'Trabalho com palavras', ['word_starts', 'title_initials', 'copy_initial_word']],
  ['sequences', 'core', 'Array updates', 'Alterações em arrays', ['running_totals', 'rotate_left_once', 'ordered_pairs']],
  ['allocation', 'advanced', 'Allocated strings', 'Strings alocadas', ['copy_after_colon', 'slice_window', 'double_marks']],
  ['nodes', 'advanced', 'Traversals and counts', 'Percursos e contagens', ['distinct_sorted', 'list_first_negative', 'list_rises']],
]) {
  tracks.push({id, level, title: name(en, pt), description: name(
    items.map(key => exerciseById.get(key).text.en.title).join(' · '),
    items.map(key => exerciseById.get(key).text['pt-BR'].title).join(' · ')), exercises: items});
}
