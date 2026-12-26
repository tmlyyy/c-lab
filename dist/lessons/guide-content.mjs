// Each pair describes the exercise's algorithm in the same order in both languages.
// A leading > puts an operation inside the preceding condition or loop.
const lines = text => text.split('|').map(line => line.replace(/^>+/, prefix => '    '.repeat(prefix.length))).join('\n');
const guide = (pt, en) => ({'pt-BR': lines(pt), en: lines(en)});

export const pseudocode = {
  lab_ready: guide(
    "Prepare a mensagem Lab bench ready|Acrescente uma quebra de linha|Conte os 16 caracteres da mensagem com a quebra|ESCREVA a mensagem inteira na saída padrão|RETORNE zero",
    "Prepare the message Lab bench ready|Add a newline|Count all 16 characters, including the newline|WRITE the whole message to standard output|RETURN zero"),
  session_units: guide(
    "RECEBA stations, per_station e setup|Multiplique stations por per_station|Some setup ao produto uma única vez|RETORNE a soma",
    "RECEIVE stations, per_station and setup|Multiply stations by per_station|Add setup to the product once|RETURN the sum"),
  spare_slots: guide(
    "RECEBA capacity e occupied|SE occupied for maior ou igual a capacity|>RETORNE zero|Subtraia occupied de capacity|RETORNE a diferença",
    "RECEIVE capacity and occupied|IF occupied is at least capacity|>RETURN zero|Subtract occupied from capacity|RETURN the difference"),
  cooling_band: guide(
    "RECEBA value, low e high|SE value for menor que low|>RETORNE -1|SE value for maior que high|>RETORNE 1|RETORNE zero",
    "RECEIVE value, low and high|IF value is below low|>RETURN -1|IF value is above high|>RETURN 1|RETURN zero"),
  pulse_total: guide(
    "Comece com total igual a zero e round igual a 1|ENQUANTO round for menor ou igual a rounds|>Some o dobro de round a total|>Avance uma rodada|RETORNE total",
    "Start total at zero and round at 1|WHILE round is at most rounds|>Add twice round to total|>Advance one round|RETURN total"),
  full_pairs: guide(
    "RECEBA items|Divida items por 2 usando divisão inteira|RETORNE o número de pares completos",
    "RECEIVE items|Divide items by 2 using integer division|RETURN the number of complete pairs"),
  minute_part: guide(
    "RECEBA minutes|Separe grupos completos de 60 minutos|RETORNE o resto da divisão por 60",
    "RECEIVE minutes|Group the minutes into full sets of 60|RETURN the remainder after dividing by 60"),
  direction_step: guide(
    "RECEBA from e to|SE from for menor que to|>RETORNE from mais 1|SE from for maior que to|>RETORNE from menos 1|RETORNE from",
    "RECEIVE from and to|IF from is less than to|>RETURN from plus 1|IF from is greater than to|>RETURN from minus 1|RETURN from"),
  within_margin: guide(
    "Calcule low subtraindo margin de target|Calcule high somando margin a target|SE reading estiver entre low e high, incluindo os limites|>RETORNE 1|RETORNE zero",
    "Find low by subtracting margin from target|Find high by adding margin to target|IF reading is between low and high, including both limits|>RETURN 1|RETURN zero"),
  middle_of_three: guide(
    "RECEBA a, b e c|SE a estiver entre b e c em qualquer ordem, inclusive nos limites|>RETORNE a|SE b estiver entre a e c pelo mesmo critério|>RETORNE b|RETORNE c",
    "RECEIVE a, b and c|IF a lies between b and c in either order, including ties|>RETURN a|IF b lies between a and c by the same test|>RETURN b|RETURN c"),
  digit_value: guide(
    "RECEBA mark|SE mark estiver fora do intervalo de '0' a '9'|>RETORNE -1|Subtraia o código de '0' do código de mark|RETORNE a diferença",
    "RECEIVE mark|IF mark is outside the range '0' through '9'|>RETURN -1|Subtract the character code for '0' from mark|RETURN the difference"),
  closing_mark: guide(
    "RECEBA mark|SE mark for '('|>RETORNE o caractere ')'|SE mark for '['|>RETORNE o caractere ']'|SE mark for '{'|>RETORNE o caractere '}'|RETORNE zero",
    "RECEIVE mark|IF mark is '('|>RETURN the character ')'|IF mark is '['|>RETURN the character ']'|IF mark is '{'|>RETURN the character '}'|RETURN zero"),
  first_mark: guide(
    "RECEBA ac e av|SE ac for 2 e o primeiro caractere de av[1] existir|>ESCREVA somente o primeiro caractere|ESCREVA uma quebra de linha|RETORNE zero",
    "RECEIVE ac and av|IF ac is 2 and av[1] has a first character|>WRITE only that first character|WRITE a newline|RETURN zero"),
  argument_ticks: guide(
    "Comece o índice em 1 para pular o nome do programa|ENQUANTO o índice for menor que ac|>ESCREVA um sinal de mais, mesmo se o argumento for vazio|>Avance o índice|ESCREVA uma quebra de linha|RETORNE zero",
    "Start the index at 1 to skip the program name|WHILE the index is below ac|>WRITE one plus sign, even for an empty argument|>Advance the index|WRITE a newline|RETURN zero"),
  echo_framed: guide(
    "ESCREVA o colchete de abertura|SE ac for maior que 1|>Comece na primeira posição de av[1]|>ENQUANTO houver um caractere antes de '\\0'|>>ESCREVA o caractere e avance uma posição|ESCREVA o colchete de fechamento e uma quebra de linha|RETORNE zero",
    "WRITE an opening bracket|IF ac is greater than 1|>Start at the first position in av[1]|>WHILE there is a character before '\\0'|>>WRITE that character and advance one position|WRITE the closing bracket and a newline|RETURN zero"),
  visible_width: guide(
    "Comece na posição zero de text|ENQUANTO o caractere atual não for '\\0' nem uma quebra de linha|>Avance uma posição, incluindo espaços na contagem|RETORNE a posição em que parou",
    "Start at position zero in text|WHILE the current character is neither '\\0' nor a newline|>Advance one position, counting spaces too|RETURN the position where you stopped"),
  digit_total: guide(
    "Comece com total e índice iguais a zero|ENQUANTO o caractere atual não for '\\0'|>SE o caractere estiver entre '0' e '9'|>>Subtraia '0' para obter o valor e some-o a total|>Avance o índice|RETORNE total",
    "Start total and the index at zero|WHILE the current character is not '\\0'|>IF the character is between '0' and '9'|>>Subtract '0' to get its value and add it to total|>Advance the index|RETURN total"),
  first_repeat: guide(
    "Comece na posição zero|ENQUANTO o caractere atual não for '\\0'|>SE houver uma posição anterior e os dois caracteres forem iguais|>>RETORNE a posição atual|>Avance uma posição|RETORNE -1",
    "Start at position zero|WHILE the current character is not '\\0'|>IF there is a previous position and the characters match|>>RETURN the current position|>Advance one position|RETURN -1"),
  last_separator: guide(
    "Comece com last igual a -1 e índice zero|ENQUANTO o caractere atual não for '\\0'|>SE o caractere for '/'|>>Guarde a posição atual em last|>Avance uma posição|RETORNE last",
    "Start last at -1 and the index at zero|WHILE the current character is not '\\0'|>IF the character is '/'|>>Save the current position in last|>Advance one position|RETURN last"),
  word_starts: guide(
    "Comece com count e índice iguais a zero|ENQUANTO o caractere atual não for '\\0'|>SE o caractere não for espaço e estiver no início ou após um espaço|>>Some 1 a count|>Avance uma posição|RETORNE count",
    "Start count and the index at zero|WHILE the current character is not '\\0'|>IF it is not a space and is at the start or just after a space|>>Add 1 to count|>Advance one position|RETURN count"),
  fold_upper: guide(
    "Comece na primeira posição de text|ENQUANTO o caractere atual não for '\\0'|>SE a letra estiver entre 'A' e 'Z'|>>Some a diferença entre 'a' e 'A' e grave na mesma posição|>Avance uma posição|TERMINE sem mudar o terminador",
    "Start at the first position in text|WHILE the current character is not '\\0'|>IF the letter is between 'A' and 'Z'|>>Add the difference between 'a' and 'A' and store it at the same position|>Advance one position|FINISH with the terminator unchanged"),
  mask_digits: guide(
    "Comece na primeira posição de text|ENQUANTO o caractere atual não for '\\0'|>SE o caractere estiver entre '0' e '9'|>>Grave '#' no lugar do dígito|>Avance uma posição|TERMINE sem mudar o terminador",
    "Start at the first position in text|WHILE the current character is not '\\0'|>IF the character is between '0' and '9'|>>Store '#' in place of the digit|>Advance one position|FINISH with the terminator unchanged"),
  title_initials: guide(
    "Comece na primeira posição de text|ENQUANTO o caractere atual não for '\\0'|>SE a posição for a primeira ou vier depois de um espaço|>>SE a letra estiver entre 'a' e 'z'|>>>Subtraia a diferença entre 'a' e 'A' e grave na mesma posição|>Avance uma posição",
    "Start at the first position in text|WHILE the current character is not '\\0'|>IF this is the first position or it follows a space|>>IF the letter is between 'a' and 'z'|>>>Subtract the difference between 'a' and 'A' and store it at the same position|>Advance one position"),
  shared_start: guide(
    "Use o mesmo índice, começando em zero, para left e right|ENQUANTO left ainda não tiver terminado e os dois caracteres forem iguais|>Avance o índice nas duas strings|RETORNE o índice",
    "Use the same index, starting at zero, for left and right|WHILE left has not ended and the two characters match|>Advance the index in both strings|RETURN the index"),
  decimal_prefix: guide(
    "Comece com value e índice iguais a zero|ENQUANTO o caractere atual estiver entre '0' e '9'|>Converta o caractere em dígito subtraindo '0'|>Multiplique value por dez e some o dígito|>Avance uma posição|RETORNE value",
    "Start value and the index at zero|WHILE the current character is between '0' and '9'|>Turn the character into a digit by subtracting '0'|>Multiply value by ten and add the digit|>Advance one position|RETURN value"),
  sample_label: guide(
    "RECEBA mark|SE estiver entre 'A' e 'F'|>RETORNE 2|SE estiver entre '0' e '9'|>RETORNE 1|RETORNE zero",
    "RECEIVE mark|IF it is between 'A' and 'F'|>RETURN 2|IF it is between '0' and '9'|>RETURN 1|RETURN zero"),
  label_segments: guide(
    "Comece com count e índice iguais a zero|ENQUANTO o caractere atual não for '\\0'|>SE não for hífen e estiver no início ou após um hífen|>>Some 1 a count|>Avance uma posição|RETORNE count",
    "Start count and the index at zero|WHILE the current character is not '\\0'|>IF it is not a hyphen and is at the start or just after a hyphen|>>Add 1 to count|>Advance one position|RETURN count"),
  longest_stable_span: guide(
    "Comece com current, longest e índice iguais a zero|ENQUANTO o índice for menor que count|>SE a leitura estiver entre low e high, inclusive|>>Some 1 a current|>SENÃO|>>Zere current, pois a sequência acabou|>SE current for maior que longest|>>Guarde o novo recorde em longest|>Avance uma posição|RETORNE longest",
    "Start current, longest and the index at zero|WHILE the index is below count|>IF the reading is between low and high, including both limits|>>Add 1 to current|>ELSE|>>Reset current to zero because the run ended|>IF current is greater than longest|>>Save the new record in longest|>Advance one position|RETURN longest"),
  limit_reading: guide(
    "RECEBA reading, low e high|SE reading for NULL|>TERMINE sem acessar o endereço|Leia o valor apontado por reading|SE o valor for menor que low|>Grave low nesse endereço|SENÃO, SE for maior que high|>Grave high nesse endereço",
    "RECEIVE reading, low and high|IF reading is NULL|>FINISH without accessing an address|Read the value pointed to by reading|IF the value is below low|>Store low at that address|ELSE, IF the value is above high|>Store high at that address"),
  first_drop: guide(
    "Comece o índice em 1 para ter um valor anterior|ENQUANTO o índice for menor que count|>SE o valor atual for menor que o anterior|>>RETORNE o índice atual|>Avance uma posição|RETORNE -1",
    "Start the index at 1 so there is a previous value|WHILE the index is below count|>IF the current value is below its predecessor|>>RETURN the current index|>Advance one position|RETURN -1"),
  running_totals: guide(
    "Comece com sum e índice iguais a zero|ENQUANTO o índice for menor que count|>Leia o valor atual antes de sobrescrevê-lo|>Some esse valor a sum|>Grave sum na posição atual|>Avance uma posição",
    "Start sum and the index at zero|WHILE the index is below count|>Read the current value before overwriting it|>Add that value to sum|>Store sum at the current position|>Advance one position"),
  rotate_left_once: guide(
    "SE count for zero|>TERMINE sem acessar o array|Guarde o primeiro valor em first|Comece na posição 1|ENQUANTO o índice for menor que count|>Copie o valor atual para a posição anterior|>Avance uma posição|Grave first na última posição",
    "IF count is zero|>FINISH without accessing the array|Save the first value in first|Start at position 1|WHILE the index is below count|>Copy the current value into the previous slot|>Advance one position|Store first in the last slot"),
  count_peaks: guide(
    "Comece com peaks igual a zero e índice igual a 1|ENQUANTO houver posições à esquerda e à direita|>SE o valor atual for maior que os dois vizinhos|>>Some 1 a peaks|>Avance uma posição|RETORNE peaks",
    "Start peaks at zero and the index at 1|WHILE the current position has a left and a right neighbor|>IF its value exceeds both neighbors|>>Add 1 to peaks|>Advance one position|RETURN peaks"),
  nearest_zero: guide(
    "SE count for zero|>RETORNE zero|Guarde o primeiro valor em best|Comece na posição 1|ENQUANTO o índice for menor que count|>SE o valor atual estiver estritamente mais perto de zero que best|>>Guarde o valor atual, com seu sinal, em best|>Avance uma posição|RETORNE best",
    "IF count is zero|>RETURN zero|Save the first value in best|Start at position 1|WHILE the index is below count|>IF the current value is strictly closer to zero than best|>>Save the signed current value in best|>Advance one position|RETURN best"),
  ordered_pairs: guide(
    "Comece na posição zero|ENQUANTO houver duas posições para formar um par|>SE o primeiro valor for maior que o segundo|>>Guarde o primeiro valor e troque as posições|>Avance duas posições|TERMINE sem mexer em um elemento que sobrar",
    "Start at position zero|WHILE there are two positions to form a pair|>IF the first value is greater than the second|>>Save the first value and swap the positions|>Advance two positions|FINISH with any leftover element untouched"),
  copy_adjusted_readings: guide(
    "SE count for zero|>RETORNE NULL|ALOQUE espaço para count inteiros em copy|SE a reserva de memória falhar|>RETORNE NULL|Comece na posição zero|ENQUANTO o índice for menor que count|>Grave values na posição atual mais offset na posição correspondente de copy|>Avance uma posição|RETORNE o endereço de copy",
    "IF count is zero|>RETURN NULL|ALLOCATE space for count integers in copy|IF allocation fails|>RETURN NULL|Start at position zero|WHILE the index is below count|>Add offset to the current value and store it at the same position in copy|>Advance one position|RETURN the address of copy"),
  first_reading_at_least: guide(
    "Comece com start em zero e end em count|ENQUANTO start for menor que end|>Encontre a posição do meio entre start e end|>SE o valor do meio for menor que threshold|>>Mova start para logo depois do meio|>SENÃO|>>Mova end para o meio, guardando-o como possível resposta|SE start for igual a count|>RETORNE -1|RETORNE start",
    "Start with start at zero and end at count|WHILE start is below end|>Find the middle position between start and end|>IF the middle value is below threshold|>>Move start just past the middle|>ELSE|>>Move end to the middle, keeping it as a possible answer|IF start equals count|>RETURN -1|RETURN start"),
  append_log_entry: guide(
    "ALOQUE espaço para um novo nó|SE a reserva falhar|>RETORNE o head original|Guarde value no nó e deixe next igual a NULL|SE head for NULL|>RETORNE o endereço do novo nó|Comece no primeiro nó|ENQUANTO o nó atual tiver um próximo|>Siga next|Aponte o next do último nó para o novo nó|RETORNE head",
    "ALLOCATE room for a new node|IF allocation fails|>RETURN the original head|Store value in the node and set its next to NULL|IF head is NULL|>RETURN the address of the new node|Start at the first node|WHILE the current node has a successor|>Follow next|Point the last node's next to the new node|RETURN head"),
  sort_by_magnitude: guide(
    "Marque que uma primeira passagem deve ocorrer|ENQUANTO a passagem anterior trocou algum par ou for a primeira|>Comece uma passagem sem trocas registradas|>ENQUANTO existir um próximo par de vizinhos|>>SE a distância do valor esquerdo até zero for maior|>>>Troque os vizinhos e registre a troca|>>Avance uma posição|TERMINE quando uma passagem inteira não fizer trocas",
    "Mark that the first pass should run|WHILE this is the first pass or the previous pass swapped a pair|>Start the pass with no swaps recorded|>WHILE another neighboring pair exists|>>IF the left value is farther from zero|>>>Swap the neighbors and record the swap|>>Advance one position|FINISH when a full pass makes no swaps"),
  distinct_sorted: guide(
    "Comece com groups e índice iguais a zero|ENQUANTO o índice for menor que count|>SE for o primeiro valor ou for diferente do anterior|>>Some 1 a groups|>Avance uma posição|RETORNE groups",
    "Start groups and the index at zero|WHILE the index is below count|>IF this is the first value or differs from the previous one|>>Add 1 to groups|>Advance one position|RETURN groups"),
  copy_after_colon: guide(
    "Comece no início de src|ENQUANTO não encontrar ':' nem '\\0'|>Avance uma posição|SE encontrar ':'|>Avance mais uma vez para o início da cópia|Conte os caracteres restantes até '\\0'|ALOQUE espaço para a contagem mais o terminador|SE a reserva falhar|>RETORNE NULL|Copie os caracteres restantes e o terminador|RETORNE o endereço da cópia",
    "Start at the beginning of src|WHILE you have found neither ':' nor '\\0'|>Advance one position|IF you find ':'|>Advance once more to the start of the copy|Count the characters left before '\\0'|ALLOCATE room for that count plus the terminator|IF allocation fails|>RETURN NULL|Copy the remaining characters and the terminator|RETURN the address of the copy"),
  double_marks: guide(
    "Comece com zero posições necessárias|ENQUANTO houver caracteres antes de '\\0'|>Conte uma posição por caractere e uma extra se for '/'|ALOQUE o número de posições mais uma para '\\0'|SE a reserva falhar|>RETORNE NULL|Volte para o início da origem|ENQUANTO ainda houver um caractere|>Copie o caractere para a próxima posição livre|>SE for '/'|>>Copie mais uma barra e avance no destino|>Avance na origem|Grave '\\0' na posição livre|RETORNE o endereço da cópia",
    "Start with zero required positions|WHILE there are characters before '\\0'|>Count one position per character and one extra if it is '/'|ALLOCATE that many positions plus one for '\\0'|IF allocation fails|>RETURN NULL|Go back to the start of the source|WHILE another character remains|>Copy the character into the next free slot|>IF it is '/'|>>Copy another slash and advance in the destination|>Advance in the source|Store '\\0' in the free slot|RETURN the address of the copy"),
  slice_window: guide(
    "Avance na origem até start ou '\\0', o que vier primeiro|Conte até width caracteres disponíveis a partir daí|ALOQUE espaço para a contagem mais o terminador|SE a reserva falhar|>RETORNE NULL|Copie os caracteres contados na mesma ordem|Grave '\\0' depois do último caractere|RETORNE o endereço da cópia",
    "Advance through the source to start or '\\0', whichever comes first|From there, count up to width available characters|ALLOCATE room for that count plus the terminator|IF allocation fails|>RETURN NULL|Copy the counted characters in the same order|Store '\\0' after the last character|RETURN the address of the copy"),
  list_first_negative: guide(
    "Comece no primeiro nó com índice zero|ENQUANTO o ponteiro atual não for NULL|>SE o valor do nó for negativo|>>RETORNE o índice|>Siga next e some 1 ao índice|RETORNE -1",
    "Start at the first node with index zero|WHILE the current pointer is not NULL|>IF this node's value is negative|>>RETURN the index|>Follow next and add 1 to the index|RETURN -1"),
  list_rises: guide(
    "Comece no primeiro nó com rises igual a zero|ENQUANTO existir um nó atual e ele apontar para o próximo|>SE o valor do próximo nó for maior que o atual|>>Some 1 a rises|>Siga next para avançar um nó|RETORNE rises",
    "Start at the first node with rises at zero|WHILE there is a current node and it points to a next node|>IF the next node's value is greater than the current one|>>Add 1 to rises|>Follow next to advance one node|RETURN rises"),
};

// Captions that depend on what changed in the example, rather than the general instruction.
const just = (pt, en) => ({'pt-BR': pt, en});
const exampleLine = (pt, en) => () => just(pt, en);
const at = (v, active) => {
  const value = v[active[0]][active[1]];
  return value === ' ' ? "' '" : typeof value === 'string' ? `'${value}'` : value;
};
const walk = {
  spare_slots: {1: exampleLine('3 é menor que 8. Ainda há espaço, então o cálculo continua.', '3 is less than 8. There is still room, so the calculation continues.'),
    2: exampleLine('A diferença entre 8 vagas e 3 ocupadas é 5.', 'The difference between 8 slots and 3 occupied slots is 5.')},
  cooling_band: {1: exampleLine('-2 é menor que 0. A função retorna -1 e não precisa verificar o limite superior.', '-2 is below 0. The function returns -1 without checking the upper limit.')},
  pulse_total: {loop: v => just(`A rodada ${v.round} soma ${2 * v.round} pulsos. O total agora é ${v.total}.`, `Round ${v.round} adds ${2 * v.round} pulses. The total is now ${v.total}.`),
    4: exampleLine('As três rodadas terminaram. A função retorna os 12 pulsos acumulados.', 'All three rounds have finished. The function returns the 12 accumulated pulses.')},
  full_pairs: {2: exampleLine('7 forma 3 pares completos. O item que sobra fica de fora.', '7 makes 3 complete pairs. The leftover item is left out.')},
  minute_part: {2: exampleLine('Duas horas usam 120 minutos. Sobram 15 dos 135 minutos iniciais.', 'Two hours use 120 minutes. That leaves 15 of the initial 135 minutes.')},
  direction_step: {2: exampleLine('O destino 3 está à direita de -2. Andar uma posição leva a -1.', 'The target 3 is to the right of -2. Moving one position leads to -1.')},
  middle_of_three: {1: exampleLine('9 é maior que os dois outros valores. 6 fica entre 2 e 9.', '9 is larger than both other values. 6 lies between 2 and 9.')},
  digit_value: {2: exampleLine("Os caracteres de '0' a '9' são consecutivos. '7' fica sete posições depois de '0'.", "The characters '0' through '9' are consecutive. '7' sits seven places after '0'.")},
  closing_mark: {2: exampleLine("A função retorna ']'. O teste mostra o código numérico desse caractere, 93.", "The function returns ']'. The test shows that character's numeric code, 93.")},
  argument_ticks: {loop: v => just(`O argumento av[${v.index}] existe. A saída recebe mais um '+'.`, `Argument av[${v.index}] exists. Another '+' is written to the output.`)},
  echo_framed: {loop: v => just(`Escreva o caractere na posição ${v.index} de av[1].`, `Write the character at position ${v.index} of av[1].`)},
  visible_width: {loop: (v, p, a) => just(`Na posição ${v.index}, ${at(v, a)} é contado. A largura chega a ${v.width}.`, `At position ${v.index}, ${at(v, a)} counts. The width reaches ${v.width}.`),
    5: exampleLine("A posição 4 contém '\\0'. Ela encerra a string e fica fora da contagem.", "Position 4 holds '\\0'. It ends the string and is left out of the count.")},
  digit_total: {loop: (v, p, a) => v.total === p.total
    ? just(`${at(v, a)} não é dígito, então o total fica em ${v.total}.`, `${at(v, a)} is not a digit, so the total stays at ${v.total}.`)
    : just(`Some ${v.total - p.total} ao total. O novo total é ${v.total}.`, `Add ${v.total - p.total} to the total. The new total is ${v.total}.`)},
  first_repeat: {loop: v => v.equal
    ? just(`A posição ${v.index} repete o caractere anterior. A busca termina aqui.`, `Position ${v.index} repeats the previous character. The search ends here.`)
    : just(`A posição ${v.index} difere da anterior. A busca continua.`, `Position ${v.index} differs from the previous one. The search continues.`)},
  last_separator: {loop: (v, p) => v.last !== p.last
    ? just(`Uma barra aparece na posição ${v.index}. Guarde esse índice em last.`, `There is a slash at position ${v.index}. Save that index in last.`)
    : just(`A posição ${v.index} não contém uma barra. Mantenha last em ${v.last}.`, `Position ${v.index} has no slash. Keep last at ${v.last}.`)},
  word_starts: {loop: (v, p, a) => countStarts(v, p, a, 'word')},
  label_segments: {loop: (v, p, a) => countStarts(v, p, a, 'part')},
  fold_upper: {loop: (v, p, a) => rewriteCharacter(v, p, a, "é uma maiúscula", "is an uppercase letter")},
  mask_digits: {loop: (v, p, a) => rewriteCharacter(v, p, a, "é um dígito", "is a digit")},
  title_initials: {loop: (v, p, a) => rewriteCharacter(v, p, a, "é uma minúscula no início de uma palavra", "is a lowercase letter at the start of a word")},
  shared_start: {loop: v => v.equal
    ? just(`As duas strings têm o mesmo caractere na posição ${v.index}. Avance o índice.`, `The two strings match at position ${v.index}. Advance the index.`)
    : just(`A primeira diferença está na posição ${v.index}. O índice já indica quantos caracteres coincidiram.`, `The first difference is at position ${v.index}. The index is also the number of matching characters.`)},
  decimal_prefix: {loop: (v, p) => just(`Multiplique ${p.value} por 10 e some ${v.mark}. Agora value vale ${v.value}.`, `Multiply ${p.value} by 10 and add ${v.mark}. Now value is ${v.value}.`),
    3: exampleLine("O caractere 'a' interrompe a leitura. O 4 aparece depois e não entra no número.", "'a' stops the scan. The 4 comes afterward and is left out of the number.")},
  sample_label: {1: exampleLine("C está entre 'A' e 'F'. A função devolve 2.", "C is between 'A' and 'F'. The function returns 2.")},
  longest_stable_span: {loop: (v, p, a) => v.current
    ? just(`${at(v, a)} está dentro dos limites. A sequência atual chega a ${v.current} e a maior vale ${v.longest}.`, `${at(v, a)} is within the limits. The current run reaches ${v.current} and the longest is ${v.longest}.`)
    : just(`${at(v, a)} está fora dos limites. current volta a zero, mas o recorde de ${v.longest} fica guardado.`, `${at(v, a)} is outside the limits. The current run resets and the record of ${v.longest} stays.`)},
  limit_reading: {0: exampleLine('reading guarda o endereço de value. No início, esse endereço guarda -4.', 'reading holds the address of value. At first, that address stores -4.'),
    2: exampleLine('O valor -4 está abaixo de 0. Gravar por *reading muda value para 0 no mesmo endereço.', '-4 is below 0. Writing through *reading changes value to 0 at the same address.')},
  first_drop: {loop: v => v.drop
    ? just(`${v.current} é menor que ${v.previous}. Encontramos a primeira queda.`, `${v.current} is below ${v.previous}. This is the first drop.`)
    : just(`${v.current} não é menor que ${v.previous}. A busca continua.`, `${v.current} is not below ${v.previous}. Continue scanning.`)},
  running_totals: {loop: (v, p, a) => addRunning(v, p, a), 3: (v, p, a) => addRunning(v, p, a)},
  rotate_left_once: {loop: (v, p, a) => just(`Copie ${v.values[a[1] + 1]} para a posição ${a[1]}. O primeiro 2 continua salvo em first.`, `Copy ${v.values[a[1] + 1]} into position ${a[1]}. The original 2 stays saved in first.`)},
  count_peaks: {loop: (v, p, a) => v.peaks > p.peaks
    ? just(`${at(v, a)} é maior que os dois vizinhos. A contagem chega a ${v.peaks}.`, `${at(v, a)} exceeds both neighbors. The count reaches ${v.peaks}.`)
    : just(`${at(v, a)} não supera os dois vizinhos. A contagem fica em ${v.peaks}.`, `${at(v, a)} does not exceed both neighbors. The count stays at ${v.peaks}.`)},
  nearest_zero: {1: exampleLine('2 está a duas posições de zero, mais perto que -6. best passa a valer 2.', '2 is two steps from zero, closer than -6. best becomes 2.'),
    2: exampleLine('-2 e 2 estão à mesma distância de zero. Como 2 apareceu primeiro, best continua valendo 2.', '-2 and 2 are the same distance from zero. 2 appeared first, so best stays at 2.')},
  ordered_pairs: {loop: (v, p, a) => just(`Troque ${p.values[a[1]]} e ${p.values[a[1] + 1]} para pôr o menor primeiro.`, `Swap ${p.values[a[1]]} and ${p.values[a[1] + 1]} to put the smaller value first.`)},
  copy_adjusted_readings: {2: exampleLine('Some 3 à primeira leitura, 7, e guarde 10 na primeira posição da cópia.', 'Add 3 to the first reading, 7, and store 10 in the first position of the copy.'),
    3: exampleLine('Some 3 à leitura 2 e guarde 5. As duas posições estão preenchidas. Retorne o endereço da cópia.', 'Add 3 to the reading 2 and store 5. Both slots are filled. Return the address of the copy.')},
  first_reading_at_least: {loop: v => v.qualifies
    ? just(`O valor no meio, ${v.values[v.middle]}, alcança o limite. Mova end para ${v.middle} para testar posições anteriores.`, `The middle value, ${v.values[v.middle]}, reaches the threshold. Move end to ${v.middle} to try earlier positions.`)
    : just(`O valor ${v.values[v.middle]} é baixo demais. Mova start para ${v.middle + 1}.`, `The value ${v.values[v.middle]} is too low. Move start to ${v.middle + 1}.`),
    4: exampleLine('start e end se encontram em 1, a primeira posição com valor igual ou maior que 3.', 'start and end meet at 1, the first position with a value of 3 or more.')},
  append_log_entry: {1: exampleLine('head é NULL. O novo nó, que guarda 8 e aponta para NULL, passa a ser o primeiro.', 'head is NULL. The new node, which stores 8 and points to NULL, becomes the first node.')},
  sort_by_magnitude: {loop: v => just(`O array mostra o resultado da passagem ${v.pass}. Só foram trocados pares em que o valor à esquerda estava mais longe de zero.`, `The array shows the result of pass ${v.pass}. Only pairs whose left value was farther from zero were swapped.`)},
  distinct_sorted: {loop: (v, p, a) => v.groups > p.groups
    ? just(`${at(v, a)} inicia um novo grupo. A contagem chega a ${v.groups}.`, `${at(v, a)} starts a new group. The count reaches ${v.groups}.`)
    : just(`${at(v, a)} repete o valor anterior. A contagem continua em ${v.groups}.`, `${at(v, a)} repeats the previous value. The count stays at ${v.groups}.`)},
  double_marks: {2: exampleLine("A barra '/' usa duas posições na cópia. A próxima posição livre agora é 3.", "The slash '/' uses two slots in the copy. The next free position is now 3.")},
  list_first_negative: {2: exampleLine('head aponta para o nó na posição 2, que contém -2. Esse é o primeiro valor negativo.', 'head points to the node at position 2, which holds -2. This is the first negative value.'),
    3: exampleLine('A posição encontrada é 2. A função termina sem alterar os nós.', 'The position is 2. The function finishes without changing the nodes.')},
  list_rises: {loop: v => v['next.value'] > v.value
    ? just(`O próximo nó contém ${v['next.value']}, maior que ${v.value}. O contador chega a ${v.rises}.`, `The next node holds ${v['next.value']}, greater than ${v.value}. The count reaches ${v.rises}.`)
    : just(`O próximo nó contém ${v['next.value']}, que não supera ${v.value}. O contador fica em ${v.rises}.`, `The next node holds ${v['next.value']}, which is not greater than ${v.value}. The count stays at ${v.rises}.`)},
};

function countStarts(v, p, active, kind) {
  const current = at(v, active);
  if (v.count === p.count) return just(`${current} não inicia outro grupo. A contagem fica em ${v.count}.`,
    `${current} does not start another group. The count stays at ${v.count}.`);
  return kind === 'word'
    ? just(`${current} inicia uma palavra. Agora são ${v.count}.`, `${current} starts a word. The count is now ${v.count}.`)
    : just(`${current} inicia uma parte da etiqueta. Agora são ${v.count}.`, `${current} starts a label segment. The count is now ${v.count}.`);
}

function rewriteCharacter(v, p, active, reasonPT, reasonEN) {
  const index = active[1];
  const previous = at(p, active);
  const current = at(v, active);
  return current === previous ? just(`Na posição ${index}, ${previous} permanece igual.`, `At position ${index}, ${previous} stays the same.`)
    : just(`Na posição ${index}, ${previous} ${reasonPT}. Grave ${current} nesse mesmo lugar.`,
      `At position ${index}, ${previous} ${reasonEN}. Store ${current} in the same slot.`);
}

function addRunning(v, p, active) {
  const change = v.sum - p.sum;
  return just(`Some ${change} a ${p.sum} e grave ${v.sum} na posição ${active[1]}.`,
    `Add ${change} to ${p.sum} and store ${v.sum} in position ${active[1]}.`);
}

export function walkthrough(exercise) {
  return exercise.trace.map(({step, values, active}, index) => {
    const previous = exercise.trace[index - 1]?.values;
    const captions = walk[exercise.id];
    const caption = captions?.[index] ?? (step === 1 && captions?.loop);
    const text = caption ? caption(values, previous, active) : just(exercise.text['pt-BR'].steps[step], exercise.text.en.steps[step]);
    const prior = {...values};
    if (exercise.id === 'echo_framed') prior['av[1]'] = [...exercise.cases[0].args[0], '\\0'];
    return {fields: prior, active: active ?? (exercise.id === 'echo_framed' && index >= 1 && index <= 2 ? ['av[1]', index - 1] : undefined), text};
  });
}
