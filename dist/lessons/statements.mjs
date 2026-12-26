// Parameters are described in prototype order. Examples come from the runner's cases.
const pair = (pt, en) => ({'pt-BR': pt, en});
function task(objective, parameters, result) {
  const entry = {};
  for (const key of ['pt-BR', 'en']) {
    entry[key] = {objective: objective[key], parameters: parameters[key], result: result[key]};
  }
  return entry;
}
const args = pair('ac inclui o nome do programa. Os argumentos do usuário começam em av[1].',
  'ac includes the program name. User arguments start at av[1].');
const text = pair('text é a string de entrada. Não a modifique.', 'text is the input string. Leave it unchanged.');
const writable = pair('text é uma string editável. Mantenha o terminador \\0.',
  'text is a writable string. Keep its \\0 terminator.');
const array = pair('values contém os count inteiros de entrada. Não altere o array.',
  'values holds count input integers. Do not modify the array.');
const mutable = pair('values é o array a modificar. count indica quantos elementos ele contém.',
  'values is the array to modify. count is its number of elements.');
const list = pair('head aponta para o primeiro nó ou é NULL se a lista estiver vazia.',
  'head points to the first node or is NULL for an empty list.');
const mark = pair('mark é o caractere a classificar.', 'mark is the character to classify.');
const src = pair('src é a string de origem.', 'src is the source string.');

export const statements = {
  lab_ready: task(
    pair('Exiba a mensagem fixa de prontidão.', 'Print the fixed ready message.'),
    pair('Ignore todos os argumentos, se houver.', 'Ignore any command-line arguments.'),
    pair('Imprima exatamente "Lab bench ready\\n" e encerre com código 0.', 'Print exactly "Lab bench ready\\n" and exit with status 0.')),
  session_units: task(
    pair('Calcule o total de unidades necessárias para uma sessão.', 'Calculate the total units needed for a session.'),
    pair('stations é o número de estações, per_station é o consumo de cada uma e setup é o custo fixo de preparação.',
      'stations is the station count, per_station is each station’s usage and setup is the fixed preparation cost.'),
    pair('Retorne o consumo de todas as estações mais a preparação.', 'Return the combined usage of all stations plus preparation.')),
  spare_slots: task(
    pair('Determine quantos espaços ainda estão livres.', 'Find how many slots are still free.'),
    pair('capacity é o total de espaços. occupied é a quantidade já ocupada.', 'capacity is the total number of slots. occupied is the number already taken.'),
    pair('Retorne a quantidade livre. Se a ocupação atingir ou ultrapassar a capacidade, retorne 0.',
      'Return the free slot count. Return 0 if occupancy reaches or exceeds capacity.')),
  cooling_band: task(
    pair('Classifique uma leitura em relação a um intervalo.', 'Classify a reading relative to a range.'),
    pair('value é a leitura. low e high são os limites inferior e superior.', 'value is the reading. low and high are the lower and upper bounds.'),
    pair('Retorne −1 abaixo de low, 1 acima de high e 0 dentro do intervalo.', 'Return −1 below low, 1 above high and 0 inside the range.')),
  pulse_total: task(
    pair('Conte os pulsos emitidos em todas as rodadas.', 'Count the pulses emitted over all rounds.'),
    pair('rounds é o número de rodadas. A primeira emite 2 pulsos e cada nova rodada emite 2 a mais que a anterior.',
      'rounds is the number of rounds. The first emits 2 pulses and each subsequent round emits 2 more than the previous one.'),
    pair('Retorne o total acumulado, incluindo a última rodada.', 'Return the cumulative total including the last round.')),
  full_pairs: task(
    pair('Forme o maior número possível de pares de itens.', 'Form as many pairs of items as possible.'),
    pair('items é a quantidade disponível. Cada item pertence a no máximo um par.', 'items is the available quantity. Each item can belong to at most one pair.'),
    pair('Retorne a quantidade de pares completos. Com menos de dois itens, retorne 0.', 'Return the number of complete pairs. Return 0 for fewer than two items.')),
  minute_part: task(
    pair('Separe a parte dos minutos de uma duração.', 'Extract the minute component of a duration.'),
    pair('minutes indica a duração total em minutos.', 'minutes is the total duration in minutes.'),
    pair('Retorne os minutos que sobram após as horas completas, de 0 a 59. Para horas exatas, retorne 0.',
      'Return the minutes left after whole hours, from 0 to 59. Return 0 for an exact number of hours.')),
  direction_step: task(
    pair('Dê um único passo de uma unidade em direção ao destino.', 'Take one unit step toward the destination.'),
    pair('from é a posição inicial e to é o destino na reta numérica.', 'from is the starting position and to is the destination on the number line.'),
    pair('Retorne a nova posição. Se as posições forem iguais, retorne from.', 'Return the new position. If the positions match, return from.')),
  within_margin: task(
    pair('Verifique se uma leitura está dentro da tolerância.', 'Check whether a reading is within tolerance.'),
    pair('reading é a leitura, target é a referência e margin é o desvio máximo em qualquer direção.',
      'reading is the measurement, target is the reference and margin is the maximum deviation in either direction.'),
    pair('Retorne 1 se o desvio for menor ou igual à margem e 0 caso contrário. Com margem zero, só a igualdade é aceita.',
      'Return 1 if the deviation is at most the margin, otherwise 0. A zero margin requires equality.')),
  middle_of_three: task(
    pair('Encontre a mediana de três inteiros.', 'Find the median of three integers.'),
    pair('a, b e c podem vir em qualquer ordem e podem se repetir.', 'a, b and c may appear in any order and may repeat.'),
    pair('Retorne o valor que ocuparia a segunda posição em ordem crescente. Se dois forem iguais, retorne o valor repetido.',
      'Return the second value in ascending order. If two values match, return the repeated value.')),
  digit_value: task(
    pair('Converta um dígito ASCII em inteiro.', 'Convert an ASCII digit to an integer.'), mark,
    pair("Para '0' a '9', retorne o número de 0 a 9 correspondente. Para outro caractere, retorne −1.",
      "For '0' through '9', return the corresponding number from 0 to 9. Return −1 for any other character.")),
  closing_mark: task(
    pair('Identifique o fechamento de um delimitador.', 'Identify the matching closing delimiter.'), mark,
    pair('Para (, [ e {, retorne o código ASCII de ), ] e }, respectivamente. Para qualquer outra entrada, retorne 0.',
      'For (, [ and {, return the ASCII code of ), ] and }, respectively. Return 0 for any other input.')),
  first_mark: task(
    pair('Exiba o primeiro caractere de um único argumento.', 'Print the first character of a single argument.'), args,
    pair('Com exatamente um argumento não vazio, imprima seu primeiro caractere e uma quebra de linha. Nos demais casos, imprima apenas a quebra de linha.',
      'For exactly one nonempty argument, print its first character and a newline. Otherwise print only a newline.')),
  argument_ticks: task(
    pair('Represente cada argumento com um sinal de mais.', 'Represent each argument with a plus sign.'), args,
    pair('Imprima um + por argumento, inclusive vazio, sem espaços. Termine com uma quebra de linha, mesmo sem argumentos.',
      'Print one + per argument, including empty arguments, with no spaces. End with a newline even when there are no arguments.')),
  echo_framed: task(
    pair('Exiba o primeiro argumento entre colchetes.', 'Print the first argument in square brackets.'), args,
    pair('Preserve os espaços internos e ignore argumentos extras. Sem argumento ou com o primeiro vazio, imprima []. Sempre termine com uma quebra de linha.',
      'Preserve spaces and ignore extra arguments. Print [] if the first argument is absent or empty. Always end with a newline.')),
  visible_width: task(
    pair('Meça o comprimento da primeira linha.', 'Measure the length of the first line.'), text,
    pair('Conte todos os caracteres, inclusive espaços, antes de \\n ou \\0. Retorne 0 se a primeira linha estiver vazia.',
      'Count all characters, including spaces, before \\n or \\0. Return 0 for an empty first line.')),
  mark_count: task(
    pair('Conte as ocorrências de um caractere em uma string.', 'Count occurrences of a character in a string.'),
    pair('text é a string original e mark é o caractere procurado. Não modifique text.', 'text is the original string and mark is the character to find. Leave text unchanged.'),
    pair('Retorne a contagem diferenciando maiúsculas de minúsculas. Retorne 0 se a string estiver vazia ou não contiver mark.',
      'Return the case-sensitive count. Return 0 if the string is empty or does not contain mark.')),
  digit_total: task(
    pair('Some os valores dos dígitos ASCII da string.', 'Sum the values of the ASCII digits in the string.'),
    pair('text é uma string de até 100 caracteres. Preserve o original.', 'text holds up to 100 characters. Preserve the original.'),
    pair('Conte cada dígito separadamente, mesmo em sequência. Ignore os demais caracteres. Sem dígitos, retorne 0.',
      'Add digits individually even when adjacent. Ignore other characters. Return 0 if there are no digits.')),
  first_repeat: task(
    pair('Localize o primeiro par de caracteres consecutivos iguais.', 'Find the first pair of identical adjacent characters.'), text,
    pair('Retorne o índice do segundo caractere do par, contando a partir de 0. Sem par, inclusive em texto vazio, retorne −1.',
      'Return the zero-based index of the second character in that pair. Return −1 if there is no pair, including for empty text.')),
  last_separator: task(
    pair('Localize a última barra / da string.', 'Locate the last slash / in the string.'), text,
    pair('Retorne o índice da última barra, contando a partir de 0. Sem barra, retorne −1.',
      'Return the zero-based index of the last slash. Return −1 if there is no slash.')),
  word_starts: task(
    pair('Conte as palavras separadas por espaços comuns.', 'Count words separated by ordinary spaces.'), text,
    pair('Cada trecho contínuo sem espaços vale uma palavra. Espaços repetidos não criam palavras. Retorne 0 para texto vazio ou só com espaços.',
      'Each uninterrupted run of non-space characters counts once. Repeated spaces add no words. Return 0 for empty or all-space input.')),
  fold_upper: task(
    pair('Converta letras maiúsculas ASCII em minúsculas.', 'Convert ASCII uppercase letters to lowercase.'), writable,
    pair('Substitua A a Z pelas letras minúsculas correspondentes em text. Preserve todo o restante, inclusive a string vazia.',
      'Replace A through Z in text with their lowercase equivalents. Preserve everything else, including an empty string.')),
  mask_digits: task(
    pair('Oculte os dígitos de uma string.', 'Mask the digits in a string.'), writable,
    pair('Troque cada dígito de 0 a 9 por um único # em text. Preserve os demais caracteres e o comprimento.',
      'Replace each digit from 0 to 9 with one # in text. Preserve all other characters and the length.')),
  title_initials: task(
    pair('Converta em maiúscula a inicial minúscula de cada palavra.', 'Capitalize the lowercase initial of each word.'), writable,
    pair('Altere apenas letras de a a z no início de text ou logo após um espaço comum. Mantenha espaços e demais caracteres. Em "2a", o a permanece minúsculo.',
      'Change only letters a through z at the start of text or immediately after an ordinary space. Keep spaces and all other characters. In "2a", a stays lowercase.')),
  shared_start: task(
    pair('Meça o maior prefixo comum a duas strings.', 'Measure the longest common prefix of two strings.'),
    pair('left e right são as duas strings. Preserve ambas.', 'left and right are the two input strings. Preserve both.'),
    pair('Retorne o número de caracteres iniciais idênticos, diferenciando maiúsculas e minúsculas. Se uma string for vazia, retorne 0.',
      'Return the number of matching leading characters, respecting case. Return 0 if either string is empty.')),
  copy_initial_word: task(
    pair('Copie o trecho anterior ao primeiro espaço comum.', 'Copy the portion before the first ordinary space.'),
    pair('src é a entrada. dest é um destino separado com espaço para toda a origem e o terminador. Os exemplos mostram apenas src.',
      'src is the input. dest is a separate buffer large enough for the entire source and terminator. Examples show only src.'),
    pair('Grave em dest o trecho seguido de \\0. Se src começar com espaço ou for vazia, grave uma string vazia. Sem espaços, copie tudo. Preserve src.',
      'Write the prefix followed by \\0 into dest. Write an empty string if src is empty or starts with a space. Copy everything if there are no spaces. Preserve src.')),
  alternate_output: task(
    pair('Exiba os caracteres de índices pares de um argumento.', 'Print characters at even indices of an argument.'), args,
    pair('Com exatamente um argumento, imprima os caracteres nos índices 0, 2, 4… em ordem. Termine com uma quebra de linha. Para texto vazio ou outra quantidade de argumentos, imprima só a quebra.',
      'For exactly one argument, print characters at indices 0, 2, 4… in order. End with a newline. For empty text or any other argument count, print only the newline.')),
  decimal_prefix: task(
    pair('Leia o número decimal no início de uma string.', 'Read the decimal number at the start of a string.'),
    pair('text começa com no máximo quatro dígitos. Não modifique a string.', 'text has at most four leading digits. Leave the string unchanged.'),
    pair('Retorne o valor dos dígitos iniciais até o primeiro caractere não numérico. Se não começar por um dígito, inclusive em texto vazio, retorne 0.',
      'Return the value of the leading digits up to the first non-digit. Return 0 if the first character is not a digit or the text is empty.')),
  sample_label: task(
    pair('Classifique um caractere ASCII.', 'Classify a single ASCII character.'), mark,
    pair('Retorne 2 para A a F, 1 para 0 a 9 e 0 nos demais casos, inclusive letras minúsculas.',
      'Return 2 for A through F, 1 for 0 through 9 and 0 otherwise, including lowercase letters.')),
  label_segments: task(
    pair('Conte os segmentos não vazios separados por hífens.', 'Count nonempty hyphen-separated segments.'),
    pair('label é o texto a analisar. Não o modifique.', 'label is the text to examine. Leave it unchanged.'),
    pair('Ignore segmentos vazios no início, no fim e entre hífens consecutivos. Retorne 0 para texto vazio ou só com hífens.',
      'Ignore empty segments at the ends and between consecutive hyphens. Return 0 for empty text or only hyphens.')),
  longest_stable_span: task(
    pair('Encontre o maior trecho consecutivo de leituras dentro da faixa.', 'Find the longest consecutive run of readings in range.'),
    pair('values contém count leituras. low e high delimitam a faixa, incluindo os dois extremos.',
      'values holds count readings. low and high define the inclusive range.'),
    pair('Retorne o comprimento do maior trecho. Uma leitura fora da faixa interrompe o trecho. Para um array vazio, retorne 0.',
      'Return the length of the longest run. An out-of-range reading breaks the run. Return 0 for an empty array.')),
  limit_reading: task(
    pair('Ajuste uma leitura para que fique dentro da faixa permitida.', 'Clamp one reading to the permitted range.'),
    pair('reading aponta para o inteiro a modificar. low é o mínimo e high é o máximo.', 'reading points to the integer to update. low is the minimum and high is the maximum.'),
    pair('Grave low se a leitura for menor, high se for maior e preserve valores na faixa. Se reading for NULL, encerre sem acessar a memória.',
      'Store low for a reading below the minimum or high for one above the maximum. Keep in-range values. If reading is NULL, stop without dereferencing it.')),
  first_drop: task(
    pair('Localize a primeira queda entre elementos consecutivos.', 'Locate the first decrease between consecutive elements.'), array,
    pair('Retorne o índice, a partir de 0, do primeiro valor estritamente menor que o anterior. Sem queda ou com menos de dois elementos, retorne −1.',
      'Return the zero-based index of the first value strictly smaller than its predecessor. Return −1 if there is no decrease or fewer than two elements.')),
  running_totals: task(
    pair('Transforme os valores em somas acumuladas.', 'Transform the values into running totals.'), mutable,
    pair('Cada posição deve conter a soma dos valores originais desde o início até ela, inclusive. Mantenha o array vazio intacto.',
      'Each position must contain the sum of the original values from the start through that position. Leave an empty array unchanged.')),
  rotate_left_once: task(
    pair('Faça uma rotação de uma posição para a esquerda.', 'Rotate the array one position to the left.'), mutable,
    pair('O primeiro elemento passa para o fim. Os demais avançam uma posição para a esquerda. Com zero ou um elemento, nada muda.',
      'The first element moves to the end. All others shift one position left. Zero or one element means no change.')),
  count_peaks: task(
    pair('Conte os picos internos de um array.', 'Count interior peaks in an array.'), array,
    pair('Um pico é estritamente maior que os dois vizinhos imediatos. Ignore as extremidades e os empates. Com menos de três elementos, retorne 0.',
      'A peak strictly exceeds both immediate neighbors. Exclude endpoints and ties. Return 0 for fewer than three elements.')),
  nearest_zero: task(
    pair('Identifique o inteiro mais próximo de zero.', 'Find the integer closest to zero.'), array,
    pair('Retorne o próprio valor, com seu sinal. Se houver empate na distância, retorne o primeiro. Para um array vazio, retorne 0.',
      'Return the actual value with its sign. On equal distances return the first value. Return 0 for an empty array.')),
  reverse_prefix: task(
    pair('Inverta apenas o início de uma string.', 'Reverse only the beginning of a string.'),
    pair('text é a string editável. limit é a quantidade não negativa de caracteres a inverter.',
      'text is the writable string. limit is the nonnegative number of characters to reverse.'),
    pair('Inverta até limit caracteres em text e preserve o restante, inclusive \\0. Se o limite exceder o tamanho, inverta tudo. Com limite 0, nada muda.',
      'Reverse up to limit characters in text and preserve the remainder, including \\0. Reverse the whole string if shorter. A zero limit changes nothing.')),
  split_minutes: task(
    pair('Converta uma duração em horas completas e minutos restantes.', 'Convert a duration to whole hours and remaining minutes.'),
    pair('total vai de 0 a 10000 minutos. hours e minutes são ponteiros válidos e distintos. A entrada dos exemplos mostra apenas total.',
      'total ranges from 0 to 10000 minutes. hours and minutes are valid distinct pointers. Example input shows only total.'),
    pair('Grave as horas em *hours e os minutos restantes, de 0 a 59, em *minutes. Os exemplos mostram [horas, minutos].',
      'Write whole hours to *hours and remaining minutes from 0 to 59 to *minutes. Examples show [hours, minutes].')),
  ordered_pairs: task(
    pair('Ordene cada par consecutivo de forma independente.', 'Order each consecutive pair independently.'), mutable,
    pair('Nos pares de índices (0, 1), (2, 3) e assim por diante, deixe o menor valor primeiro. Mantenha o último elemento se ficar sem par.',
      'For index pairs (0, 1), (2, 3) and so on, put the smaller value first. Leave an unpaired last element unchanged.')),
  copy_adjusted_readings: task(
    pair('Crie uma cópia das leituras com um ajuste individual.', 'Create a copy with each reading adjusted.'),
    pair('values contém count leituras originais. offset é o ajuste a somar a cada uma.', 'values holds count original readings. offset is the adjustment to add to each.'),
    pair('Retorne um ponteiro para um novo array com os valores ajustados na ordem original. Preserve values.',
      'Return a pointer to a new array of adjusted values in the original order. Leave values unchanged.')),
  first_reading_at_least: task(
    pair('Localize por busca binária a primeira leitura que atinge o limite.', 'Use binary search to find the first reading meeting the threshold.'),
    pair('values contém count leituras em ordem não decrescente. threshold é o mínimo procurado.',
      'values holds count readings in nondecreasing order. threshold is the minimum sought.'),
    pair('Retorne o primeiro índice com valor maior ou igual a threshold, mesmo com repetições. Se não existir ou o array for vazio, retorne −1.',
      'Return the first index with a value at least threshold, including in a run of duplicates. Return −1 if absent or the array is empty.')),
  append_log_entry: task(
    pair('Acrescente um nó ao final de uma lista simplesmente encadeada.', 'Append a node to the end of a singly linked list.'),
    pair('head aponta para o primeiro nó ou é NULL. value é o inteiro a armazenar no novo nó.',
      'head points to the first node or is NULL. value is the integer to store in the new node.'),
    pair('Retorne o ponteiro para o início da lista resultante. Nos exemplos, os colchetes mostram os valores dos nós na ordem da lista.',
      'Return the head pointer of the resulting list. Brackets show node values in list order.')),
  sort_by_magnitude: task(
    pair('Ordene os inteiros por distância crescente até zero.', 'Sort integers by increasing distance from zero.'), mutable,
    pair('Preserve os sinais e a ordem relativa de valores à mesma distância. Arrays vazios ou com um elemento não mudam.',
      'Preserve signs and the relative order of values at the same distance. Empty and single-element arrays stay unchanged.')),
  distinct_sorted: task(
    pair('Conte os valores distintos em um array ordenado.', 'Count distinct values in a sorted array.'),
    pair('values contém count inteiros em ordem não decrescente. Preserve o array.', 'values holds count integers in nondecreasing order. Preserve the array.'),
    pair('Cada valor conta uma vez, independentemente de quantas vezes aparecer. Retorne 0 para um array vazio.',
      'Count each value once regardless of repetitions. Return 0 for an empty array.')),
  copy_after_colon: task(
    pair('Copie o trecho após o primeiro sinal de dois-pontos.', 'Copy the portion after the first colon.'), src,
    pair('Retorne uma nova string sem o primeiro separador. Mantenha os dois-pontos posteriores. Se o primeiro separador não existir ou for o último caractere, devolva uma cópia vazia.',
      'Return a new string excluding the first colon but keeping later colons. Return an empty copy if the first colon is absent or is the last character.')),
  double_marks: task(
    pair('Duplique cada barra / ao copiar uma string.', 'Double every slash / when copying a string.'), src,
    pair('Retorne uma nova string com duas barras por barra original. Preserve a ordem e os demais caracteres. Sem barras, devolva uma cópia idêntica.',
      'Return a new string with two slashes per original slash. Preserve order and all other characters. If no slashes occur, return an identical copy.')),
  slice_window: task(
    pair('Copie uma janela de caracteres da string.', 'Copy a window of characters from a string.'),
    pair('src é a origem. start é o índice inicial, a partir de 0. width é o máximo de caracteres. Ambos os números vão de 0 a 100.',
      'src is the source. start is the zero-based starting index. width is the maximum length. Both numbers range from 0 to 100.'),
    pair('Retorne uma nova string a partir de start, limitada por width ou pelo fim de src. Se width for 0 ou start atingir ou ultrapassar o tamanho, devolva uma cópia vazia.',
      'Return a new string starting at start and stopping at width characters or the end of src. Return an empty copy for zero width or a start at or beyond the length.')),
  list_first_negative: task(
    pair('Localize o primeiro nó de valor negativo.', 'Find the first node with a negative value.'), list,
    pair('Retorne seu índice, contando o primeiro nó como 0. Se a lista estiver vazia ou não houver valor negativo, retorne −1.',
      'Return its index, counting the first node as 0. Return −1 for an empty list or if there is no negative value.')),
  list_rises: task(
    pair('Conte os aumentos entre nós consecutivos.', 'Count increases between consecutive nodes.'), list,
    pair('Conte uma ligação apenas se o próximo valor for estritamente maior que o atual. Empates não contam. Com menos de dois nós, retorne 0.',
      'Count a link only if the next value strictly exceeds the current one. Ties do not count. Return 0 for fewer than two nodes.')),
};
