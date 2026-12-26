export default [
  {
    "id": "full_pairs",
    "tags": [
      "operators",
      "conditions"
    ],
    "text": {
      "en": {
        "title": "Complete pairs",
        "description": "Return how many pairs fit in a nonnegative item count. Leave a single leftover item out.",
        "rules": [
          "items is between 0 and 1000."
        ],
        "hints": [
          "How many items make one pair?",
          "Try grouping seven marks two at a time.",
          "An unpaired item should not increase the answer."
        ],
        "steps": [
          "Read the parameters in order.",
          "Divide the count by two using whole numbers.",
          "Return the whole quotient."
        ]
      },
      "pt-BR": {
        "title": "Pares completos",
        "description": "Devolva quantos pares cabem em uma quantidade não negativa de itens. Desconsidere o item que sobrar.",
        "rules": [
          "items vai de 0 a 1000."
        ],
        "hints": [
          "Quantos itens formam um par?",
          "Experimente separar sete marcas de duas em duas.",
          "Um item sem par não deve aumentar a resposta."
        ],
        "steps": [
          "Leia os parâmetros na ordem indicada.",
          "Divida a quantidade por dois usando números inteiros.",
          "Devolva o quociente inteiro."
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
          7
        ],
        "expected": "3",
        "target": "return",
        "body": "lab_number(full_pairs(7));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          0
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(full_pairs(0));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          8
        ],
        "expected": "4",
        "target": "return",
        "body": "lab_number(full_pairs(8));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          1
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(full_pairs(1));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "items": 7
        }
      },
      {
        "step": 1,
        "values": {
          "items": 7,
          "pair_size": 2
        }
      },
      {
        "step": 2,
        "values": {
          "return": 3
        }
      }
    ],
    "signature": "int full_pairs(int items)"
  },
  {
    "id": "minute_part",
    "tags": [
      "operators",
      "conditions"
    ],
    "text": {
      "en": {
        "title": "Minutes on the clock",
        "description": "Return the minutes left after removing all full hours from a nonnegative duration in minutes.",
        "rules": [
          "minutes is between 0 and 1000."
        ],
        "hints": [
          "Think of a clock reaching the next hour.",
          "Sixty minutes complete one group.",
          "Try a duration of exactly one hour."
        ],
        "steps": [
          "Read the parameters in order.",
          "Group the minutes into sets of sixty.",
          "Return the remainder after division by sixty."
        ]
      },
      "pt-BR": {
        "title": "Minutos no relógio",
        "description": "Devolva os minutos restantes depois de retirar todas as horas completas de uma duração não negativa em minutos.",
        "rules": [
          "minutes vai de 0 a 1000."
        ],
        "hints": [
          "Pense no relógio ao completar uma hora.",
          "Sessenta minutos completam um grupo.",
          "Experimente uma duração de exatamente uma hora."
        ],
        "steps": [
          "Leia os parâmetros na ordem indicada.",
          "Separe os minutos em grupos de sessenta.",
          "Devolva o resto da divisão por sessenta."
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
          135
        ],
        "expected": "15",
        "target": "return",
        "body": "lab_number(minute_part(135));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          60
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(minute_part(60));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          59
        ],
        "expected": "59",
        "target": "return",
        "body": "lab_number(minute_part(59));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          0
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(minute_part(0));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "minutes": 135
        }
      },
      {
        "step": 1,
        "values": {
          "minutes": 135,
          "full_hours": 2
        }
      },
      {
        "step": 2,
        "values": {
          "return": 15
        }
      }
    ],
    "signature": "int minute_part(int minutes)"
  },
  {
    "id": "direction_step",
    "tags": [
      "operators",
      "conditions"
    ],
    "text": {
      "en": {
        "title": "One step toward a target",
        "description": "Move one position from the starting point (from) toward the target (to). Return the new position, or from if you are already there.",
        "rules": [
          "Each input is between -1000 and 1000."
        ],
        "hints": [
          "Which side is the target on?",
          "Look at the position immediately next to the starting point.",
          "When both inputs match, moving would take you farther away."
        ],
        "steps": [
          "Read the parameters in order.",
          "Compare the starting position with the target.",
          "Add one below the target, subtract one above it, or return the same position."
        ]
      },
      "pt-BR": {
        "title": "Um passo até o destino",
        "description": "Ande uma posição do ponto de partida (from) em direção ao destino (to). Devolva a nova posição ou from se já estiver no destino.",
        "rules": [
          "Cada entrada vai de -1000 a 1000."
        ],
        "hints": [
          "De que lado está o destino?",
          "Observe a posição imediatamente ao lado da partida.",
          "Com entradas iguais, andar afastaria você do destino."
        ],
        "steps": [
          "Leia os parâmetros na ordem indicada.",
          "Compare a posição inicial com o destino.",
          "Some um abaixo do destino, subtraia um acima dele ou devolva a mesma posição."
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
          -2,
          3
        ],
        "expected": "-1",
        "target": "return",
        "body": "lab_number(direction_step(-2, 3));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          4,
          4
        ],
        "expected": "4",
        "target": "return",
        "body": "lab_number(direction_step(4, 4));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          0,
          -2
        ],
        "expected": "-1",
        "target": "return",
        "body": "lab_number(direction_step(0, -2));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "from": -2,
          "to": 3
        }
      },
      {
        "step": 1,
        "values": {
          "from < to": 1
        }
      },
      {
        "step": 2,
        "values": {
          "return": -1
        }
      }
    ],
    "signature": "int direction_step(int from, int to)"
  },
  {
    "id": "within_margin",
    "tags": [
      "operators",
      "conditions"
    ],
    "text": {
      "en": {
        "title": "Inside the margin",
        "description": "Return 1 if reading is within margin units of target, inclusive. Otherwise return 0. The margin is nonnegative.",
        "rules": [
          "reading and target are between -1000 and 1000. margin is between 0 and 1000."
        ],
        "hints": [
          "Which values lie at the edges?",
          "Draw the acceptable interval around the target.",
          "Try a reading equal to either edge."
        ],
        "steps": [
          "Read the parameters in order.",
          "Subtract the margin to find the lower edge and add it to find the upper edge.",
          "Return one if both limits are respected, or zero otherwise."
        ]
      },
      "pt-BR": {
        "title": "Dentro da margem",
        "description": "Devolva 1 se a leitura estiver a no máximo margin unidades de target, incluindo as extremidades. Caso contrário, devolva 0. A margem é não negativa.",
        "rules": [
          "reading e target vão de -1000 a 1000. margin vai de 0 a 1000."
        ],
        "hints": [
          "Quais valores ficam nas extremidades?",
          "Desenhe o intervalo aceitável ao redor do destino.",
          "Teste uma leitura exatamente em uma das extremidades."
        ],
        "steps": [
          "Leia os parâmetros na ordem indicada.",
          "Subtraia a margem para achar o limite inferior e some para achar o superior.",
          "Devolva um se a leitura respeitar os dois limites, ou zero caso contrário."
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
          12,
          10,
          3
        ],
        "expected": "1",
        "target": "return",
        "body": "lab_number(within_margin(12, 10, 3));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          7,
          10,
          3
        ],
        "expected": "1",
        "target": "return",
        "body": "lab_number(within_margin(7, 10, 3));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          14,
          10,
          3
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(within_margin(14, 10, 3));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          5,
          5,
          0
        ],
        "expected": "1",
        "target": "return",
        "body": "lab_number(within_margin(5, 5, 0));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "reading": 12,
          "target": 10,
          "margin": 3
        }
      },
      {
        "step": 1,
        "values": {
          "low": 7,
          "high": 13,
          "reading": 12
        }
      },
      {
        "step": 2,
        "values": {
          "return": 1
        }
      }
    ],
    "signature": "int within_margin(int reading, int target, int margin)"
  },
  {
    "id": "middle_of_three",
    "tags": [
      "operators",
      "conditions"
    ],
    "text": {
      "en": {
        "title": "Middle value",
        "description": "Return the middle value of three integers, including ties.",
        "rules": [
          "Each input is between -1000 and 1000."
        ],
        "hints": [
          "The middle value has a neighbour on either side.",
          "Try ordering three slips of paper.",
          "A repeated value can occupy the middle position."
        ],
        "steps": [
          "Read the parameters in order.",
          "Check whether a lies between b and c in either order.",
          "If a is outside, check b the same way. Return c if neither fits."
        ]
      },
      "pt-BR": {
        "title": "Valor do meio",
        "description": "Devolva o valor do meio entre três inteiros, mesmo quando houver empate.",
        "rules": [
          "Cada entrada vai de -1000 a 1000."
        ],
        "hints": [
          "O valor do meio tem um vizinho de cada lado.",
          "Experimente ordenar três papéis com números.",
          "Um valor repetido pode ocupar a posição central."
        ],
        "steps": [
          "Leia os parâmetros na ordem indicada.",
          "Verifique se a está entre b e c em qualquer ordem.",
          "Se a estiver fora, faça o mesmo com b. Devolva c se nenhum dos dois servir."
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
          9,
          6,
          2
        ],
        "expected": "6",
        "target": "return",
        "body": "lab_number(middle_of_three(9, 6, 2));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          3,
          3,
          8
        ],
        "expected": "3",
        "target": "return",
        "body": "lab_number(middle_of_three(3, 3, 8));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          -1,
          7,
          2
        ],
        "expected": "2",
        "target": "return",
        "body": "lab_number(middle_of_three(-1, 7, 2));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          4,
          8,
          1
        ],
        "expected": "4",
        "target": "return",
        "body": "lab_number(middle_of_three(4, 8, 1));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "a": 9,
          "b": 6,
          "c": 2
        }
      },
      {
        "step": 1,
        "values": {
          "a_in_range": false,
          "b_in_range": true
        }
      },
      {
        "step": 2,
        "values": {
          "return": 6
        }
      }
    ],
    "signature": "int middle_of_three(int a, int b, int c)"
  },
  {
    "id": "digit_value",
    "tags": [
      "characters",
      "conditions"
    ],
    "text": {
      "en": {
        "title": "Read a digit",
        "description": "Return the value of an ASCII digit, or -1 for any other character.",
        "rules": [
          "mark is one ASCII character."
        ],
        "hints": [
          "Is the symbol a digit?",
          "Compare a character with character literals.",
          "The symbol for zero and the integer zero have different values."
        ],
        "steps": [
          "Read the parameters in order.",
          "Check that the character lies between 0 and 9 in the character table.",
          "Subtract the character for zero from a digit. Return minus one for other characters."
        ]
      },
      "pt-BR": {
        "title": "Ler um dígito",
        "description": "Devolva o valor numérico de um dígito ASCII ou -1 para qualquer outro caractere.",
        "rules": [
          "mark é um caractere ASCII."
        ],
        "hints": [
          "O símbolo é um dígito?",
          "Compare o caractere com literais de caractere.",
          "O símbolo zero e o inteiro zero têm valores diferentes."
        ],
        "steps": [
          "Leia os parâmetros na ordem indicada.",
          "Confira se o caractere fica entre os símbolos 0 e 9 na tabela.",
          "Subtraia o caractere zero do dígito. Devolva menos um para os demais caracteres."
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
          "7"
        ],
        "expected": "7",
        "target": "return",
        "body": "lab_number(digit_value('7'));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          "0"
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(digit_value('0'));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "?"
        ],
        "expected": "-1",
        "target": "return",
        "body": "lab_number(digit_value('?'));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "9"
        ],
        "expected": "9",
        "target": "return",
        "body": "lab_number(digit_value('9'));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "mark": "7"
        }
      },
      {
        "step": 1,
        "values": {
          "mark": "7",
          "digit": true
        }
      },
      {
        "step": 2,
        "values": {
          "return": 7
        }
      }
    ],
    "signature": "int digit_value(char mark)"
  },
  {
    "id": "closing_mark",
    "tags": [
      "characters",
      "conditions"
    ],
    "text": {
      "en": {
        "title": "Closing partner",
        "description": "Return the ASCII code of the matching closing symbol for (, [ or {. Return zero for other characters.",
        "rules": [
          "mark is one ASCII character. Use character literals for the matching symbols."
        ],
        "hints": [
          "Draw the three pairs.",
          "List the three opening characters and their partners.",
          "Test a closing character as input, too."
        ],
        "steps": [
          "Read the parameters in order.",
          "Test each opening character separately.",
          "Return its partner as a character value, or zero if no pair matched."
        ]
      },
      "pt-BR": {
        "title": "Par de fechamento",
        "description": "Devolva o código ASCII do fechamento correspondente a (, [ ou {. Para outros caracteres, devolva zero.",
        "rules": [
          "mark é um caractere ASCII. Use literais de caractere para os símbolos correspondentes."
        ],
        "hints": [
          "Desenhe os três pares.",
          "Liste os três caracteres de abertura e seus parceiros.",
          "Teste também um caractere de fechamento como entrada."
        ],
        "steps": [
          "Leia os parâmetros na ordem indicada.",
          "Teste cada caractere de abertura separadamente.",
          "Devolva o parceiro como valor de caractere ou zero se nenhum par corresponder."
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
          "["
        ],
        "expected": "93",
        "target": "return",
        "body": "lab_number(closing_mark('['));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          "x"
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(closing_mark('x'));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "("
        ],
        "expected": "41",
        "target": "return",
        "body": "lab_number(closing_mark('('));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "{"
        ],
        "expected": "125",
        "target": "return",
        "body": "lab_number(closing_mark('{'));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "mark": "["
        }
      },
      {
        "step": 1,
        "values": {
          "mark": "[",
          "partner": "]"
        }
      },
      {
        "step": 2,
        "values": {
          "return": 93
        }
      }
    ],
    "signature": "int closing_mark(char mark)"
  },
  {
    "id": "first_mark",
    "tags": [
      "output",
      "characters"
    ],
    "text": {
      "en": {
        "title": "Print one character",
        "description": "With exactly one nonempty argument, print its first character. Always finish with a newline.",
        "rules": [
          "Write to standard output. Return zero.",
          "The text argument uses ASCII.",
          "ac counts all arguments, including the program name. av[1] is the first argument you type, when present."
        ],
        "hints": [
          "Where is the program name stored?",
          "Count the program name in ac.",
          "Check that the first character exists before writing it."
        ],
        "steps": [
          "Check for exactly one argument after the program name.",
          "If the text is nonempty, write its first character.",
          "Write the final newline."
        ]
      },
      "pt-BR": {
        "title": "Imprimir um caractere",
        "description": "Com exatamente um argumento não vazio, imprima o primeiro caractere. Sempre termine com uma quebra de linha.",
        "rules": [
          "Escreva na saída padrão. Termine com código zero.",
          "O argumento de texto usa caracteres ASCII.",
          "ac conta todos os argumentos, incluindo o nome do programa. av[1] é o primeiro argumento digitado, quando existe."
        ],
        "hints": [
          "Em qual posição fica o nome do programa?",
          "Inclua o nome do programa ao contar ac.",
          "Confira se o primeiro caractere existe antes de escrevê-lo."
        ],
        "steps": [
          "Confira se há exatamente um argumento após o nome do programa.",
          "Se o texto tiver conteúdo, escreva o primeiro caractere.",
          "Escreva a quebra de linha final."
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
          "Rio"
        ],
        "expected": "R\n",
        "target": "stdout"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [],
        "expected": "\n",
        "target": "stdout"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          ""
        ],
        "expected": "\n",
        "target": "stdout"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "A",
          "B"
        ],
        "expected": "\n",
        "target": "stdout"
      }
    ],
    "allowed": [
      "write"
    ],
    "includes": "#include <unistd.h>\n",
    "trace": [
      {
        "step": 0,
        "values": {
          "ac": 2,
          "av[1]": "Rio"
        }
      },
      {
        "step": 1,
        "values": {
          "stdout": "R"
        }
      },
      {
        "step": 2,
        "values": {
          "stdout": "R\n"
        }
      }
    ]
  },
  {
    "id": "argument_ticks",
    "tags": [
      "output",
      "loops"
    ],
    "text": {
      "en": {
        "title": "One mark per argument",
        "description": "Print one + for each argument after the program name, including empty arguments. Finish with a newline.",
        "rules": [
          "Write to standard output. Return zero.",
          "ac counts all arguments, including the program name. av[1] is the first argument you type, when present."
        ],
        "hints": [
          "Does the content matter here?",
          "Begin counting at the first user argument.",
          "An empty argument still occupies a position."
        ],
        "steps": [
          "Start at argument number one.",
          "While the index is smaller than ac, print a plus and advance.",
          "Write a newline after the last argument."
        ]
      },
      "pt-BR": {
        "title": "Uma marca por argumento",
        "description": "Imprima um + para cada argumento após o nome do programa, inclusive argumentos vazios. Termine com uma quebra de linha.",
        "rules": [
          "Escreva na saída padrão. Termine com código zero.",
          "ac conta todos os argumentos, incluindo o nome do programa. av[1] é o primeiro argumento digitado, quando existe."
        ],
        "hints": [
          "O conteúdo importa aqui?",
          "Comece a contar no primeiro argumento do usuário.",
          "Um argumento vazio também ocupa uma posição."
        ],
        "steps": [
          "Comece no argumento de índice um.",
          "Enquanto o índice for menor que ac, imprima um sinal de mais e avance.",
          "Escreva uma quebra de linha após o último argumento."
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
          "a",
          "b"
        ],
        "expected": "++\n",
        "target": "stdout"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [],
        "expected": "\n",
        "target": "stdout"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          ""
        ],
        "expected": "+\n",
        "target": "stdout"
      }
    ],
    "allowed": [
      "write"
    ],
    "includes": "#include <unistd.h>\n",
    "trace": [
      {
        "step": 0,
        "values": {
          "index": 1,
          "ac": 3
        }
      },
      {
        "step": 1,
        "values": {
          "index": 1,
          "stdout": "+"
        }
      },
      {
        "step": 1,
        "values": {
          "index": 2,
          "stdout": "++"
        }
      },
      {
        "step": 2,
        "values": {
          "stdout": "++\n"
        }
      }
    ]
  },
  {
    "id": "echo_framed",
    "tags": [
      "output",
      "strings",
      "loops"
    ],
    "text": {
      "en": {
        "title": "Frame an argument",
        "description": "Print the first argument between square brackets and finish with a newline. With no argument print empty brackets. Ignore later arguments.",
        "rules": [
          "Write to standard output. Return zero.",
          "ac counts all arguments, including the program name. av[1] is the first argument you type, when present."
        ],
        "hints": [
          "Which parts are always printed?",
          "Only visit the text if ac is greater than one.",
          "Keep the closing bracket outside the loop."
        ],
        "steps": [
          "Write the opening bracket.",
          "If an argument exists, write its characters in order until the end of the string.",
          "Write the closing bracket and a newline."
        ]
      },
      "pt-BR": {
        "title": "Emoldurar um argumento",
        "description": "Imprima o primeiro argumento entre colchetes e termine com uma quebra de linha. Sem argumentos, imprima colchetes vazios. Ignore os argumentos seguintes.",
        "rules": [
          "Escreva na saída padrão. Termine com código zero.",
          "ac conta todos os argumentos, incluindo o nome do programa. av[1] é o primeiro argumento digitado, quando existe."
        ],
        "hints": [
          "Quais partes sempre aparecem?",
          "Percorra o texto somente se ac for maior que um.",
          "Deixe o colchete de fechamento fora do laço."
        ],
        "steps": [
          "Escreva o colchete de abertura.",
          "Se houver um argumento, escreva seus caracteres em ordem até o fim da string.",
          "Escreva o colchete de fechamento e uma quebra de linha."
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
          "hi"
        ],
        "expected": "[hi]\n",
        "target": "stdout"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [],
        "expected": "[]\n",
        "target": "stdout"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "",
          "z"
        ],
        "expected": "[]\n",
        "target": "stdout"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "a b"
        ],
        "expected": "[a b]\n",
        "target": "stdout"
      },
      {
        "name": {
          "en": "Ignore later arguments",
          "pt-BR": "Ignorar argumentos seguintes"
        },
        "args": [
          "hi",
          "there"
        ],
        "expected": "[hi]\n",
        "target": "stdout"
      }
    ],
    "allowed": [
      "write"
    ],
    "includes": "#include <unistd.h>\n",
    "trace": [
      {
        "step": 0,
        "values": {
          "stdout": "["
        }
      },
      {
        "step": 1,
        "values": {
          "index": 0,
          "stdout": "[h"
        }
      },
      {
        "step": 1,
        "values": {
          "index": 1,
          "stdout": "[hi"
        }
      },
      {
        "step": 2,
        "values": {
          "stdout": "[hi]\n"
        }
      }
    ]
  }
];
