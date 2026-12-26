// These five examples use the original catalog inputs, captured values and
// bilingual explanations. The renderer supplies the same stepping controls.
import {exerciseById} from '../catalog.mjs';
import {walkthrough} from './guide-content.mjs';

function guide(id, pt, en, stepsPT, stepsEN) {
  const exercise = exerciseById.get(id);
  return {
    title: {'pt-BR': pt, en},
    pseudocode: {'pt-BR': stepsPT.join('\n'), en: stepsEN.join('\n')},
    steps: walkthrough(exercise),
  };
}

export const pilotGuides = {
  mark_count: guide('mark_count', 'Conte apenas as posições iguais à marca', 'Count positions that match the mark',
    ['contador ← 0', 'PARA cada caractere antes do terminador', '    SE o caractere for igual a mark', '        contador ← contador + 1', 'RETORNE contador'],
    ['count ← 0', 'FOR each character before the terminator', '    IF the character equals mark', '        count ← count + 1', 'RETURN count']),
  alternate_output: guide('alternate_output', 'Acompanhe os índices que produzem saída', 'Follow the indexes that produce output',
    ['SE houver exatamente um argumento de texto', '    PARA cada índice do texto', '        SE o índice for par', '            ESCREVA o caractere nesse índice', 'ESCREVA uma quebra de linha'],
    ['IF there is exactly one text argument', '    FOR each index in the text', '        IF the index is even', '            WRITE the character at that index', 'WRITE a newline']),
  copy_initial_word: guide('copy_initial_word', 'Veja onde a cópia termina', 'Find where the copy ends',
    ['i ← 0', 'ENQUANTO a origem em i contiver um caractere diferente de espaço e do terminador', '    destino[i] ← origem[i]', '    i ← i + 1', 'Grave o terminador em destino[i]'],
    ['i ← 0', 'WHILE the source at i is neither a space nor the terminator', '    destination[i] ← source[i]', '    i ← i + 1', 'Store the terminator at destination[i]']),
  reverse_prefix: guide('reverse_prefix', 'Troque as extremidades do prefixo', 'Swap the ends of the prefix',
    ['Meça quantos caracteres cabem antes do limite e do terminador', 'esquerda ← 0', 'direita ← quantidade medida − 1', 'ENQUANTO esquerda for menor que direita', '    Troque os dois caracteres', '    Avance esquerda e recue direita'],
    ['Measure characters up to the limit or terminator', 'left ← 0', 'right ← measured count − 1', 'WHILE left is less than right', '    Swap the two characters', '    Advance left and move right back']),
  split_minutes: guide('split_minutes', 'Separe horas completas e minutos restantes', 'Separate whole hours and remaining minutes',
    ['Calcule o quociente inteiro de total por 60', 'Grave o quociente no destino das horas', 'Calcule o resto da mesma divisão', 'Grave o resto no destino dos minutos'],
    ['Compute the integer quotient of total divided by 60', 'Store the quotient at the hours destination', 'Compute the remainder of the same division', 'Store the remainder at the minutes destination']),
};
