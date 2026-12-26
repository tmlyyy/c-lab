export default [
  {
    "id": "first_drop",
    "tags": [
      "arrays",
      "loops"
    ],
    "text": {
      "en": {
        "title": "Find the first drop",
        "description": "Return the first index whose value is lower than the previous value. Return -1 if there is no drop.",
        "rules": [
          "The array contains count integers between -100 and 100. Count ranges from 0 to 100."
        ],
        "hints": [
          "Which index has a previous value?",
          "Compare consecutive values rather than comparing every value with the first one.",
          "Equal neighbours do not form a drop."
        ],
        "steps": [
          "Start at the second element.",
          "Compare each value with the one immediately before it.",
          "Return the current index on a drop or minus one after the loop."
        ]
      },
      "pt-BR": {
        "title": "Encontrar a primeira queda",
        "description": "Devolva o primeiro índice cujo valor é menor que o anterior. Devolva -1 se não houver queda.",
        "rules": [
          "O array contém count inteiros entre -100 e 100. O tamanho varia de 0 a 100."
        ],
        "hints": [
          "Qual índice tem um valor anterior?",
          "Compare valores consecutivos, sem usar sempre o primeiro como base.",
          "Dois vizinhos iguais não formam uma queda."
        ],
        "steps": [
          "Comece no segundo elemento.",
          "Compare cada valor com o elemento imediatamente anterior.",
          "Devolva o índice atual ao encontrar uma queda ou menos um após o laço."
        ]
      }
    },
    "cases": [
      {
        "name": {
          "en": "Worked example",
          "pt-BR": "Exemplo guiado"
        },
        "args": [
          [
            2,
            4,
            1
          ],
          3
        ],
        "expected": "2",
        "target": "return",
        "body": "int values[] = {2, 4, 1}; lab_number(first_drop(values, 3));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          [],
          0
        ],
        "expected": "-1",
        "target": "return",
        "body": "int values[] = {0}; lab_number(first_drop(values, 0));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          [
            3,
            3
          ],
          2
        ],
        "expected": "-1",
        "target": "return",
        "body": "int values[] = {3, 3}; lab_number(first_drop(values, 2));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          [
            4,
            2
          ],
          2
        ],
        "expected": "1",
        "target": "return",
        "body": "int values[] = {4, 2}; lab_number(first_drop(values, 2));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "values": [
            2,
            4,
            1
          ],
          "index": 1
        }
      },
      {
        "step": 1,
        "values": {
          "index": 1,
          "previous": 2,
          "current": 4,
          "drop": false
        }
      },
      {
        "step": 1,
        "values": {
          "index": 2,
          "previous": 4,
          "current": 1,
          "drop": true
        }
      },
      {
        "step": 2,
        "values": {
          "return": 2
        }
      }
    ],
    "signature": "int first_drop(const int *values, int count)"
  },
  {
    "id": "running_totals",
    "tags": [
      "arrays",
      "loops"
    ],
    "text": {
      "en": {
        "title": "Running totals",
        "description": "Replace each element with the sum from the first element through that position.",
        "rules": [
          "The array contains count integers between -100 and 100. Count ranges from 0 to 100."
        ],
        "hints": [
          "Which value should carry across iterations?",
          "Keep the sum in a separate variable.",
          "Include a negative input when tracing the sum."
        ],
        "steps": [
          "Initialize the sum to zero.",
          "Add the current element before replacing it with the sum.",
          "Advance until every position has been updated."
        ]
      },
      "pt-BR": {
        "title": "Somas acumuladas",
        "description": "Substitua cada elemento pela soma do primeiro elemento até aquela posição.",
        "rules": [
          "O array contém count inteiros entre -100 e 100. O tamanho varia de 0 a 100."
        ],
        "hints": [
          "Qual valor precisa passar de uma volta para a outra?",
          "Guarde a soma em uma variável separada.",
          "Inclua uma entrada negativa ao acompanhar a soma."
        ],
        "steps": [
          "Inicie a soma em zero.",
          "Some o elemento atual antes de substituí-lo pela soma.",
          "Avance até atualizar todas as posições."
        ]
      }
    },
    "cases": [
      {
        "name": {
          "en": "Worked example",
          "pt-BR": "Exemplo guiado"
        },
        "args": [
          [
            2,
            -1,
            4
          ],
          3
        ],
        "expected": "[2, 1, 5]",
        "target": "return",
        "body": "int storage[] = {-9999, 2, -1, 4, 9999}; int *values = storage + 1; running_totals(values, 3); if (storage[0] != -9999 || storage[4] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 3);"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          [],
          0
        ],
        "expected": "[]",
        "target": "return",
        "body": "int storage[] = {-9999, 9999}; int *values = storage + 1; running_totals(values, 0); if (storage[0] != -9999 || storage[1] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 0);"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          [
            0
          ],
          1
        ],
        "expected": "[0]",
        "target": "return",
        "body": "int storage[] = {-9999, 0, 9999}; int *values = storage + 1; running_totals(values, 1); if (storage[0] != -9999 || storage[2] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 1);"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          [
            -2,
            -2
          ],
          2
        ],
        "expected": "[-2, -4]",
        "target": "return",
        "body": "int storage[] = {-9999, -2, -2, 9999}; int *values = storage + 1; running_totals(values, 2); if (storage[0] != -9999 || storage[3] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 2);"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "values": [
            2,
            -1,
            4
          ],
          "sum": 0
        }
      },
      {
        "step": 1,
        "values": {
          "values": [
            2,
            -1,
            4
          ],
          "sum": 2
        },
        "active": [
          "values",
          0
        ]
      },
      {
        "step": 1,
        "values": {
          "values": [
            2,
            1,
            4
          ],
          "sum": 1
        },
        "active": [
          "values",
          1
        ]
      },
      {
        "step": 2,
        "values": {
          "values": [
            2,
            1,
            5
          ],
          "sum": 5
        },
        "active": [
          "values",
          2
        ]
      }
    ],
    "signature": "void running_totals(int *values, int count)",
    "validation": {
      "!out-of-bounds": "changedGuard"
    }
  },
  {
    "id": "rotate_left_once",
    "tags": [
      "arrays",
      "loops"
    ],
    "text": {
      "en": {
        "title": "Rotate one position",
        "description": "Move the first value to the end, shifting the others one place to the left. Leave an empty array alone.",
        "rules": [
          "The array contains count integers between -100 and 100. Count ranges from 0 to 100."
        ],
        "hints": [
          "Which value would be overwritten first?",
          "Save the value that loses its position first.",
          "Before reading position zero, consider the empty case."
        ],
        "steps": [
          "Return immediately for an empty array. Otherwise save its first value.",
          "Copy each next value into the preceding position.",
          "Put the saved value in the final slot."
        ]
      },
      "pt-BR": {
        "title": "Girar uma posição",
        "description": "Mova o primeiro valor para o fim e desloque os outros uma casa à esquerda. Preserve o array vazio.",
        "rules": [
          "O array contém count inteiros entre -100 e 100. O tamanho varia de 0 a 100."
        ],
        "hints": [
          "Qual valor seria sobrescrito primeiro?",
          "Guarde o valor que perde sua posição primeiro.",
          "Antes de ler a posição zero, pense no caso vazio."
        ],
        "steps": [
          "Em um array vazio, termine. Nos demais, guarde o primeiro valor.",
          "Copie cada próximo valor para a posição anterior.",
          "Coloque o valor guardado na última posição."
        ]
      }
    },
    "cases": [
      {
        "name": {
          "en": "Worked example",
          "pt-BR": "Exemplo guiado"
        },
        "args": [
          [
            2,
            5,
            8
          ],
          3
        ],
        "expected": "[5, 8, 2]",
        "target": "return",
        "body": "int storage[] = {-9999, 2, 5, 8, 9999}; int *values = storage + 1; rotate_left_once(values, 3); if (storage[0] != -9999 || storage[4] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 3);"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          [],
          0
        ],
        "expected": "[]",
        "target": "return",
        "body": "int storage[] = {-9999, 9999}; int *values = storage + 1; rotate_left_once(values, 0); if (storage[0] != -9999 || storage[1] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 0);"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          [
            7
          ],
          1
        ],
        "expected": "[7]",
        "target": "return",
        "body": "int storage[] = {-9999, 7, 9999}; int *values = storage + 1; rotate_left_once(values, 1); if (storage[0] != -9999 || storage[2] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 1);"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          [
            4,
            2
          ],
          2
        ],
        "expected": "[2, 4]",
        "target": "return",
        "body": "int storage[] = {-9999, 4, 2, 9999}; int *values = storage + 1; rotate_left_once(values, 2); if (storage[0] != -9999 || storage[3] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 2);"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "values": [
            2,
            5,
            8
          ],
          "first": 2
        }
      },
      {
        "step": 1,
        "values": {
          "values": [
            5,
            5,
            8
          ]
        },
        "active": [
          "values",
          0
        ]
      },
      {
        "step": 1,
        "values": {
          "values": [
            5,
            8,
            8
          ]
        },
        "active": [
          "values",
          1
        ]
      },
      {
        "step": 2,
        "values": {
          "values": [
            5,
            8,
            2
          ]
        },
        "active": [
          "values",
          2
        ]
      }
    ],
    "signature": "void rotate_left_once(int *values, int count)",
    "validation": {
      "!out-of-bounds": "changedGuard"
    }
  },
  {
    "id": "count_peaks",
    "tags": [
      "arrays",
      "loops"
    ],
    "text": {
      "en": {
        "title": "Count local peaks",
        "description": "Count interior positions strictly greater than both neighbours. Ignore the two ends.",
        "rules": [
          "The array contains count integers between -100 and 100. Count ranges from 0 to 100."
        ],
        "hints": [
          "Can an endpoint have two neighbours?",
          "Try three values and compare only the middle one.",
          "A tie with either neighbour disqualifies the peak."
        ],
        "steps": [
          "Start the counter at zero and the index at one.",
          "With both neighbours available, count the current value only if it exceeds both.",
          "Return the count after the last interior position."
        ]
      },
      "pt-BR": {
        "title": "Contar picos locais",
        "description": "Conte posições internas estritamente maiores que os dois vizinhos. Ignore as extremidades.",
        "rules": [
          "O array contém count inteiros entre -100 e 100. O tamanho varia de 0 a 100."
        ],
        "hints": [
          "Uma extremidade tem dois vizinhos?",
          "Experimente três valores e compare apenas o central.",
          "Um empate com qualquer vizinho impede que a posição seja um pico."
        ],
        "steps": [
          "Comece o contador em zero e o índice em um.",
          "Com dois vizinhos disponíveis, conte o valor atual somente se superar os dois.",
          "Devolva a contagem após a última posição interna."
        ]
      }
    },
    "cases": [
      {
        "name": {
          "en": "Worked example",
          "pt-BR": "Exemplo guiado"
        },
        "args": [
          [
            1,
            4,
            2,
            5,
            0
          ],
          5
        ],
        "expected": "2",
        "target": "return",
        "body": "int values[] = {1, 4, 2, 5, 0}; lab_number(count_peaks(values, 5));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          [],
          0
        ],
        "expected": "0",
        "target": "return",
        "body": "int values[] = {0}; lab_number(count_peaks(values, 0));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          [
            2,
            2,
            1
          ],
          3
        ],
        "expected": "0",
        "target": "return",
        "body": "int values[] = {2, 2, 1}; lab_number(count_peaks(values, 3));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          [
            5,
            1
          ],
          2
        ],
        "expected": "0",
        "target": "return",
        "body": "int values[] = {5, 1}; lab_number(count_peaks(values, 2));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "values": [
            1,
            4,
            2,
            5,
            0
          ],
          "peaks": 0
        }
      },
      {
        "step": 1,
        "values": {
          "values": [
            1,
            4,
            2,
            5,
            0
          ],
          "peaks": 1,
          "index": 1
        },
        "active": [
          "values",
          1
        ]
      },
      {
        "step": 1,
        "values": {
          "values": [
            1,
            4,
            2,
            5,
            0
          ],
          "peaks": 1,
          "index": 2
        },
        "active": [
          "values",
          2
        ]
      },
      {
        "step": 1,
        "values": {
          "values": [
            1,
            4,
            2,
            5,
            0
          ],
          "peaks": 2,
          "index": 3
        },
        "active": [
          "values",
          3
        ]
      },
      {
        "step": 2,
        "values": {
          "return": 2
        }
      }
    ],
    "signature": "int count_peaks(const int *values, int count)"
  },
  {
    "id": "nearest_zero",
    "tags": [
      "arrays",
      "loops"
    ],
    "text": {
      "en": {
        "title": "Closest value to zero",
        "description": "Return the value closest to zero. On a tie keep the first. Return zero for an empty array.",
        "rules": [
          "The array contains count integers between -100 and 100. Count ranges from 0 to 100."
        ],
        "hints": [
          "Should the answer preserve its sign?",
          "The abs function gives the distance from zero.",
          "Keep the signed original value when recording a new best."
        ],
        "steps": [
          "For a nonempty array keep the first value as the current best.",
          "Compare absolute distances. Replace the best only for a smaller distance.",
          "Return the chosen signed value, or zero when the array is empty."
        ]
      },
      "pt-BR": {
        "title": "Valor mais próximo de zero",
        "description": "Devolva o valor mais próximo de zero. Em empate, mantenha o primeiro. Para um array vazio, devolva zero.",
        "rules": [
          "O array contém count inteiros entre -100 e 100. O tamanho varia de 0 a 100."
        ],
        "hints": [
          "A resposta precisa preservar o sinal?",
          "A função abs fornece a distância até zero.",
          "Guarde o valor original com seu sinal ao registrar um novo melhor resultado."
        ],
        "steps": [
          "Se o array tiver elementos, guarde o primeiro como melhor valor.",
          "Compare as distâncias absolutas. Troque o melhor valor somente se a distância diminuir.",
          "Devolva o valor escolhido com seu sinal ou zero se o array estiver vazio."
        ]
      }
    },
    "cases": [
      {
        "name": {
          "en": "Worked example",
          "pt-BR": "Exemplo guiado"
        },
        "args": [
          [
            -6,
            2,
            -2
          ],
          3
        ],
        "expected": "2",
        "target": "return",
        "body": "int values[] = {-6, 2, -2}; lab_number(nearest_zero(values, 3));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          [],
          0
        ],
        "expected": "0",
        "target": "return",
        "body": "int values[] = {0}; lab_number(nearest_zero(values, 0));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          [
            -2,
            2
          ],
          2
        ],
        "expected": "-2",
        "target": "return",
        "body": "int values[] = {-2, 2}; lab_number(nearest_zero(values, 2));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          [
            4,
            0
          ],
          2
        ],
        "expected": "0",
        "target": "return",
        "body": "int values[] = {4, 0}; lab_number(nearest_zero(values, 2));"
      }
    ],
    "allowed": [
      "abs"
    ],
    "includes": "#include <stdlib.h>\n",
    "trace": [
      {
        "step": 0,
        "values": {
          "best": -6
        }
      },
      {
        "step": 1,
        "values": {
          "current": 2,
          "best": 2
        }
      },
      {
        "step": 1,
        "values": {
          "current": -2,
          "best": 2
        }
      },
      {
        "step": 2,
        "values": {
          "return": 2
        }
      }
    ],
    "signature": "int nearest_zero(const int *values, int count)"
  },
  {
    "id": "reverse_prefix",
    "tags": [
      "strings",
      "pointers",
      "loops"
    ],
    "text": {
      "en": {
        "title": "Reverse a prefix",
        "description": "Reverse the first limit characters in place. If the string is shorter, reverse the whole string. The limit is nonnegative.",
        "rules": [
          "Input text uses ASCII. A string ends at the special character \\0."
        ],
        "hints": [
          "Where does the part to reverse end?",
          "Mark the two ends of the chosen portion on paper.",
          "The position after the prefix is outside the part to reverse."
        ],
        "steps": [
          "Find the prefix length without passing the terminator or the limit.",
          "Exchange the outer characters using a temporary variable.",
          "Move both positions toward the middle. Stop when they meet or cross."
        ]
      },
      "pt-BR": {
        "title": "Inverter um prefixo",
        "description": "Inverta os primeiros limit caracteres na própria string. Se ela for menor, inverta a string inteira. O limite é não negativo.",
        "rules": [
          "O texto usa caracteres ASCII. Uma string termina no caractere especial \\0."
        ],
        "hints": [
          "Onde termina a parte que será invertida?",
          "Marque no papel as duas pontas do trecho escolhido.",
          "A posição logo depois do prefixo fica fora da parte a inverter."
        ],
        "steps": [
          "Encontre o tamanho do prefixo sem ultrapassar o terminador nem o limite.",
          "Troque os caracteres das pontas usando uma variável temporária.",
          "Aproxime as posições do meio. Pare quando se encontrarem ou se cruzarem."
        ]
      }
    },
    "cases": [
      {
        "name": {
          "en": "Worked example",
          "pt-BR": "Exemplo guiado"
        },
        "args": [
          "planet",
          4
        ],
        "expected": "nalpet",
        "target": "return",
        "body": "char text[8] = \"planet\"; text[7] = '?'; reverse_prefix(text, 4); if (text[7] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 7);"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          "",
          2
        ],
        "expected": "",
        "target": "return",
        "body": "char text[2] = \"\"; text[1] = '?'; reverse_prefix(text, 2); if (text[1] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 1);"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "ab",
          9
        ],
        "expected": "ba",
        "target": "return",
        "body": "char text[4] = \"ab\"; text[3] = '?'; reverse_prefix(text, 9); if (text[3] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 3);"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "xy",
          0
        ],
        "expected": "xy",
        "target": "return",
        "body": "char text[4] = \"xy\"; text[3] = '?'; reverse_prefix(text, 0); if (text[3] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 3);"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "text": [
            "p",
            "l",
            "a",
            "n",
            "e",
            "t",
            "\\0"
          ],
          "limit": 4
        }
      },
      {
        "step": 1,
        "values": {
          "text": [
            "n",
            "l",
            "a",
            "p",
            "e",
            "t",
            "\\0"
          ],
          "left": 0,
          "right": 3
        },
        "active": [
          "text",
          3
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "n",
            "a",
            "l",
            "p",
            "e",
            "t",
            "\\0"
          ],
          "left": 1,
          "right": 2
        },
        "active": [
          "text",
          2
        ]
      },
      {
        "step": 2,
        "values": {
          "left": 2,
          "right": 1,
          "text": [
            "n",
            "a",
            "l",
            "p",
            "e",
            "t",
            "\\0"
          ]
        }
      }
    ],
    "signature": "void reverse_prefix(char *text, int limit)",
    "validation": {
      "!out-of-bounds": "changedGuard",
      "!missing-terminator": "missingTerminator"
    }
  },
  {
    "id": "split_minutes",
    "tags": [
      "pointers",
      "operators"
    ],
    "text": {
      "en": {
        "title": "Write two results",
        "description": "Split total minutes (0 to 10000) into hours and leftover minutes through two separate valid pointers.",
        "rules": [
          "Write the results through the two supplied pointers."
        ],
        "hints": [
          "Which variables belong to the caller?",
          "Imagine two labelled boxes owned by the caller.",
          "Changing the pointer itself would leave the caller’s number untouched."
        ],
        "steps": [
          "Identify the two destination variables through the pointers.",
          "Write the whole number of hours into the first destination.",
          "Write the remainder after division by sixty into the second destination."
        ]
      },
      "pt-BR": {
        "title": "Gravar dois resultados",
        "description": "Separe total minutos (0 a 10000) em horas e minutos restantes por meio de dois ponteiros válidos e distintos.",
        "rules": [
          "Grave os resultados nos dois destinos fornecidos por ponteiro."
        ],
        "hints": [
          "Quais variáveis pertencem a quem chamou a função?",
          "Imagine duas caixas identificadas que pertencem a quem chamou a função.",
          "Mudar o próprio ponteiro deixaria o número de quem chamou a função intacto."
        ],
        "steps": [
          "Identifique as duas variáveis de destino pelos ponteiros.",
          "Grave a quantidade de horas completas no primeiro destino.",
          "Grave o resto da divisão por sessenta no segundo destino."
        ]
      }
    },
    "cases": [
      {
        "name": {
          "en": "Worked example",
          "pt-BR": "Exemplo guiado"
        },
        "args": [
          125
        ],
        "expected": "[2, 5]",
        "target": "return",
        "body": "int out[2] = {-1,-1}; split_minutes(125, &out[0], &out[1]); lab_ints(out, 2);"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          0
        ],
        "expected": "[0, 0]",
        "target": "return",
        "body": "int out[2] = {-1,-1}; split_minutes(0, &out[0], &out[1]); lab_ints(out, 2);"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          59
        ],
        "expected": "[0, 59]",
        "target": "return",
        "body": "int out[2] = {-1,-1}; split_minutes(59, &out[0], &out[1]); lab_ints(out, 2);"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          60
        ],
        "expected": "[1, 0]",
        "target": "return",
        "body": "int out[2] = {-1,-1}; split_minutes(60, &out[0], &out[1]); lab_ints(out, 2);"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "total": 125,
          "hours": "&out[0]",
          "minutes": "&out[1]",
          "out": [
            -1,
            -1
          ]
        }
      },
      {
        "step": 1,
        "values": {
          "total": 125,
          "hours": "&out[0]",
          "minutes": "&out[1]",
          "out": [
            2,
            -1
          ]
        },
        "active": [
          "out",
          0
        ]
      },
      {
        "step": 2,
        "values": {
          "total": 125,
          "hours": "&out[0]",
          "minutes": "&out[1]",
          "out": [
            2,
            5
          ]
        },
        "active": [
          "out",
          1
        ]
      }
    ],
    "signature": "void split_minutes(int total, int *hours, int *minutes)"
  },
  {
    "id": "ordered_pairs",
    "tags": [
      "arrays",
      "algorithms"
    ],
    "text": {
      "en": {
        "title": "Order each pair",
        "description": "In each consecutive nonoverlapping pair put the smaller value first. Leave an unpaired final value unchanged.",
        "rules": [
          "The array contains count integers between -100 and 100. Count ranges from 0 to 100."
        ],
        "hints": [
          "Which positions form the second pair?",
          "Group indices as zero and one, then two and three.",
          "A last element with no partner must stay where it is."
        ],
        "steps": [
          "Start at position zero.",
          "If the pair is out of order, exchange its values using a temporary variable.",
          "Advance by two and repeat only while a complete pair remains."
        ]
      },
      "pt-BR": {
        "title": "Ordenar cada par",
        "description": "Em cada par consecutivo sem sobreposição, coloque o menor valor primeiro. Preserve o último valor se ele ficar sem par.",
        "rules": [
          "O array contém count inteiros entre -100 e 100. O tamanho varia de 0 a 100."
        ],
        "hints": [
          "Quais posições formam o segundo par?",
          "Agrupe os índices zero e um, depois dois e três.",
          "Um último elemento sem parceiro deve ficar onde está."
        ],
        "steps": [
          "Comece na posição zero.",
          "Se o par estiver fora de ordem, troque os valores usando uma variável temporária.",
          "Avance duas posições e repita apenas enquanto houver um par completo."
        ]
      }
    },
    "cases": [
      {
        "name": {
          "en": "Worked example",
          "pt-BR": "Exemplo guiado"
        },
        "args": [
          [
            5,
            2,
            4,
            3,
            1
          ],
          5
        ],
        "expected": "[2, 5, 3, 4, 1]",
        "target": "return",
        "body": "int storage[] = {-9999, 5, 2, 4, 3, 1, 9999}; int *values = storage + 1; ordered_pairs(values, 5); if (storage[0] != -9999 || storage[6] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 5);"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          [],
          0
        ],
        "expected": "[]",
        "target": "return",
        "body": "int storage[] = {-9999, 9999}; int *values = storage + 1; ordered_pairs(values, 0); if (storage[0] != -9999 || storage[1] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 0);"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          [
            2
          ],
          1
        ],
        "expected": "[2]",
        "target": "return",
        "body": "int storage[] = {-9999, 2, 9999}; int *values = storage + 1; ordered_pairs(values, 1); if (storage[0] != -9999 || storage[2] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 1);"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          [
            2,
            2
          ],
          2
        ],
        "expected": "[2, 2]",
        "target": "return",
        "body": "int storage[] = {-9999, 2, 2, 9999}; int *values = storage + 1; ordered_pairs(values, 2); if (storage[0] != -9999 || storage[3] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 2);"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "values": [
            5,
            2,
            4,
            3,
            1
          ]
        }
      },
      {
        "step": 1,
        "values": {
          "values": [
            2,
            5,
            4,
            3,
            1
          ]
        },
        "active": [
          "values",
          0
        ]
      },
      {
        "step": 1,
        "values": {
          "values": [
            2,
            5,
            3,
            4,
            1
          ]
        },
        "active": [
          "values",
          2
        ]
      },
      {
        "step": 2,
        "values": {
          "index": 4,
          "complete_pair": false,
          "values": [
            2,
            5,
            3,
            4,
            1
          ]
        }
      }
    ],
    "signature": "void ordered_pairs(int *values, int count)",
    "validation": {
      "!out-of-bounds": "changedGuard"
    }
  }
];
