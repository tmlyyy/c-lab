export default [
  {
    "id": "visible_width",
    "tags": [
      "strings",
      "loops"
    ],
    "text": {
      "en": {
        "title": "Width before a newline",
        "description": "Return the number of characters before the first newline or the end of the string. Count spaces.",
        "rules": [
          "Input text uses ASCII. A string ends at the special character \\0."
        ],
        "hints": [
          "Which character ends the line early?",
          "Try a space in the middle of a line.",
          "A newline at the beginning gives width zero."
        ],
        "steps": [
          "Start at index zero.",
          "Stop at a newline or the string terminator. Otherwise advance one position.",
          "Return the index where scanning stopped."
        ]
      },
      "pt-BR": {
        "title": "Largura antes da quebra",
        "description": "Devolva o número de caracteres antes da primeira quebra de linha ou do fim da string. Conte os espaços.",
        "rules": [
          "O texto usa caracteres ASCII. Uma string termina no caractere especial \\0."
        ],
        "hints": [
          "Qual caractere encerra a linha antes do fim da string?",
          "Experimente colocar um espaço no meio da linha.",
          "Uma quebra logo no início dá largura zero."
        ],
        "steps": [
          "Comece no índice zero.",
          "Pare na quebra de linha ou no fim da string. Nos demais casos, avance uma posição.",
          "Devolva o índice em que a leitura parou."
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
          "ab c"
        ],
        "expected": "4",
        "target": "return",
        "body": "lab_number(visible_width(\"ab c\"));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          "\nx"
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(visible_width(\"\\nx\"));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "a\nb"
        ],
        "expected": "1",
        "target": "return",
        "body": "lab_number(visible_width(\"a\\nb\"));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          ""
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(visible_width(\"\"));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "text": [
            "a",
            "b",
            " ",
            "c",
            "\\0"
          ],
          "width": 0
        }
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            "b",
            " ",
            "c",
            "\\0"
          ],
          "index": 0,
          "width": 1
        },
        "active": [
          "text",
          0
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            "b",
            " ",
            "c",
            "\\0"
          ],
          "index": 1,
          "width": 2
        },
        "active": [
          "text",
          1
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            "b",
            " ",
            "c",
            "\\0"
          ],
          "index": 2,
          "width": 3
        },
        "active": [
          "text",
          2
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            "b",
            " ",
            "c",
            "\\0"
          ],
          "index": 3,
          "width": 4
        },
        "active": [
          "text",
          3
        ]
      },
      {
        "step": 2,
        "values": {
          "text": [
            "a",
            "b",
            " ",
            "c",
            "\\0"
          ],
          "return": 4
        },
        "active": [
          "text",
          4
        ]
      }
    ],
    "signature": "int visible_width(const char *text)"
  },
  {
    "id": "mark_count",
    "tags": [
      "strings",
      "loops"
    ],
    "text": {
      "en": {
        "title": "Count a chosen character",
        "description": "Return how many times the chosen character occurs in the string. Match case exactly.",
        "rules": [
          "Input text uses ASCII. A string ends at the special character \\0.",
          "Compare the characters before the terminator only."
        ],
        "hints": [
          "Which characters should affect the count?",
          "Use one variable for the position and another for the number of matches.",
          "Every character advances the position, even when the count stays the same."
        ],
        "steps": [
          "Start at index zero with a match count of zero.",
          "Compare each character with mark. Increase the count only on a match.",
          "When you reach the end, return the count."
        ]
      },
      "pt-BR": {
        "title": "Contar um caractere escolhido",
        "description": "Devolva quantas vezes o caractere escolhido aparece na string. Diferencie maiúsculas de minúsculas.",
        "rules": [
          "O texto usa caracteres ASCII. Uma string termina no caractere especial \\0.",
          "Compare apenas os caracteres antes do terminador."
        ],
        "hints": [
          "Quais caracteres devem alterar a contagem?",
          "Use uma variável para a posição e outra para a quantidade de ocorrências.",
          "Cada caractere faz a posição avançar, mesmo quando a contagem fica igual."
        ],
        "steps": [
          "Comece no índice zero e zere o contador de ocorrências.",
          "Compare cada caractere com mark. Aumente a contagem apenas quando forem iguais.",
          "Ao chegar ao fim, devolva a contagem."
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
          "pipa",
          "p"
        ],
        "expected": "2",
        "target": "return",
        "body": "lab_number(mark_count(\"pipa\", 'p'));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          "",
          "a"
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(mark_count(\"\", 'a'));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "aA",
          "A"
        ],
        "expected": "1",
        "target": "return",
        "body": "lab_number(mark_count(\"aA\", 'A'));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "zzz",
          "z"
        ],
        "expected": "3",
        "target": "return",
        "body": "lab_number(mark_count(\"zzz\", 'z'));"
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
            "i",
            "p",
            "a",
            "\\0"
          ],
          "count": 0,
          "mark": "p"
        }
      },
      {
        "step": 1,
        "values": {
          "text": [
            "p",
            "i",
            "p",
            "a",
            "\\0"
          ],
          "index": 0,
          "count": 1,
          "mark": "p"
        },
        "active": [
          "text",
          0
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "p",
            "i",
            "p",
            "a",
            "\\0"
          ],
          "index": 1,
          "count": 1,
          "mark": "p"
        },
        "active": [
          "text",
          1
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "p",
            "i",
            "p",
            "a",
            "\\0"
          ],
          "index": 2,
          "count": 2,
          "mark": "p"
        },
        "active": [
          "text",
          2
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "p",
            "i",
            "p",
            "a",
            "\\0"
          ],
          "index": 3,
          "count": 2,
          "mark": "p"
        },
        "active": [
          "text",
          3
        ]
      },
      {
        "step": 2,
        "values": {
          "text": [
            "p",
            "i",
            "p",
            "a",
            "\\0"
          ],
          "return": 2
        },
        "active": [
          "text",
          4
        ]
      }
    ],
    "signature": "int mark_count(const char *text, char mark)"
  },
  {
    "id": "digit_total",
    "tags": [
      "strings",
      "loops"
    ],
    "text": {
      "en": {
        "title": "Sum the written digits",
        "description": "Return the sum of the individual digits in the text. Skip all other characters. Text has at most 100 characters.",
        "rules": [
          "Input text uses ASCII. A string ends at the special character \\0."
        ],
        "hints": [
          "Are 2 and 3 separate contributions here?",
          "Two adjacent digits contribute separately.",
          "Adding a character code directly can give a surprisingly large sum."
        ],
        "steps": [
          "Start at index zero with a total of zero.",
          "For each digit subtract the character zero and add the value to the total.",
          "Return the accumulated total, including zero when no digit was found."
        ]
      },
      "pt-BR": {
        "title": "Somar os dígitos escritos",
        "description": "Some os valores dos dígitos do texto, um a um. Ignore os outros caracteres. O texto tem até 100 caracteres.",
        "rules": [
          "O texto usa caracteres ASCII. Uma string termina no caractere especial \\0."
        ],
        "hints": [
          "Os dígitos 2 e 3 contribuem separadamente?",
          "Dois dígitos vizinhos contribuem separadamente.",
          "Somar diretamente o código do caractere pode dar uma soma muito maior que a esperada."
        ],
        "steps": [
          "Comece no índice zero com o total zerado.",
          "Para cada dígito, subtraia o caractere zero e some o valor ao total.",
          "Devolva a soma acumulada, inclusive zero se nenhum dígito aparecer."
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
          "a24"
        ],
        "expected": "6",
        "target": "return",
        "body": "lab_number(digit_total(\"a24\"));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          ""
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(digit_total(\"\"));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "90-1"
        ],
        "expected": "10",
        "target": "return",
        "body": "lab_number(digit_total(\"90-1\"));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "x"
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(digit_total(\"x\"));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "text": [
            "a",
            "2",
            "4",
            "\\0"
          ],
          "total": 0
        }
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            "2",
            "4",
            "\\0"
          ],
          "index": 0,
          "total": 0
        },
        "active": [
          "text",
          0
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            "2",
            "4",
            "\\0"
          ],
          "index": 1,
          "total": 2
        },
        "active": [
          "text",
          1
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            "2",
            "4",
            "\\0"
          ],
          "index": 2,
          "total": 6
        },
        "active": [
          "text",
          2
        ]
      },
      {
        "step": 2,
        "values": {
          "text": [
            "a",
            "2",
            "4",
            "\\0"
          ],
          "return": 6
        },
        "active": [
          "text",
          3
        ]
      }
    ],
    "signature": "int digit_total(const char *text)"
  },
  {
    "id": "first_repeat",
    "tags": [
      "strings",
      "loops"
    ],
    "text": {
      "en": {
        "title": "First adjacent repeat",
        "description": "Return the index of the second character in the first equal adjacent pair. Return -1 when there is no pair.",
        "rules": [
          "Input text uses ASCII. A string ends at the special character \\0."
        ],
        "hints": [
          "Which character has no left neighbour?",
          "Compare neighbours only when both positions exist.",
          "The expected index belongs to the second character of the pair."
        ],
        "steps": [
          "Start at the first character. It has no previous character.",
          "After the first position, compare the current character with its left neighbour.",
          "Return the index on the first match. Return minus one if the scan finishes."
        ]
      },
      "pt-BR": {
        "title": "Primeira repetição vizinha",
        "description": "Devolva o índice do segundo caractere do primeiro par de vizinhos iguais. Se não houver par, devolva -1.",
        "rules": [
          "O texto usa caracteres ASCII. Uma string termina no caractere especial \\0."
        ],
        "hints": [
          "Qual caractere não tem vizinho à esquerda?",
          "Compare vizinhos apenas quando as duas posições existirem.",
          "O índice pedido pertence ao segundo caractere do par."
        ],
        "steps": [
          "Comece no primeiro caractere. Ele não tem um caractere anterior.",
          "Após a primeira posição, compare o caractere atual com o vizinho à esquerda.",
          "Devolva o índice na primeira igualdade. Devolva menos um se a busca terminar."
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
          "book"
        ],
        "expected": "2",
        "target": "return",
        "body": "lab_number(first_repeat(\"book\"));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          ""
        ],
        "expected": "-1",
        "target": "return",
        "body": "lab_number(first_repeat(\"\"));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "aba"
        ],
        "expected": "-1",
        "target": "return",
        "body": "lab_number(first_repeat(\"aba\"));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "aaa"
        ],
        "expected": "1",
        "target": "return",
        "body": "lab_number(first_repeat(\"aaa\"));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "text": [
            "b",
            "o",
            "o",
            "k"
          ],
          "index": 0
        }
      },
      {
        "step": 1,
        "values": {
          "text": [
            "b",
            "o",
            "o",
            "k"
          ],
          "index": 1,
          "equal": 0
        },
        "active": [
          "text",
          1
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "b",
            "o",
            "o",
            "k"
          ],
          "index": 2,
          "equal": 1
        },
        "active": [
          "text",
          2
        ]
      },
      {
        "step": 2,
        "values": {
          "return": 2
        }
      }
    ],
    "signature": "int first_repeat(const char *text)"
  },
  {
    "id": "last_separator",
    "tags": [
      "strings",
      "loops"
    ],
    "text": {
      "en": {
        "title": "Last slash position",
        "description": "Return the index of the last slash in the text, or -1 if there is none.",
        "rules": [
          "Input text uses ASCII. A string ends at the special character \\0."
        ],
        "hints": [
          "May a later match replace an earlier one?",
          "Choose a starting value that cannot be a valid index.",
          "Returning at the first slash misses later ones."
        ],
        "steps": [
          "Start at index zero and set last to -1.",
          "Save the index every time a slash appears and keep reading.",
          "Return the saved index, initially minus one."
        ]
      },
      "pt-BR": {
        "title": "Posição da última barra",
        "description": "Devolva o índice da última barra / do texto ou -1 se ela não aparecer.",
        "rules": [
          "O texto usa caracteres ASCII. Uma string termina no caractere especial \\0."
        ],
        "hints": [
          "Uma ocorrência posterior pode substituir a anterior?",
          "Escolha um valor inicial que nunca seja um índice válido.",
          "Devolver o resultado na primeira barra ignora as seguintes."
        ],
        "steps": [
          "Comece no índice zero e inicie last com -1.",
          "Guarde o índice sempre que aparecer uma barra e continue lendo.",
          "Devolva o índice guardado, que começa em menos um."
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
          "a/b/c"
        ],
        "expected": "3",
        "target": "return",
        "body": "lab_number(last_separator(\"a/b/c\"));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          ""
        ],
        "expected": "-1",
        "target": "return",
        "body": "lab_number(last_separator(\"\"));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "/"
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(last_separator(\"/\"));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "ab"
        ],
        "expected": "-1",
        "target": "return",
        "body": "lab_number(last_separator(\"ab\"));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "text": [
            "a",
            "/",
            "b",
            "/",
            "c",
            "\\0"
          ],
          "last": -1
        }
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            "/",
            "b",
            "/",
            "c",
            "\\0"
          ],
          "index": 0,
          "last": -1
        },
        "active": [
          "text",
          0
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            "/",
            "b",
            "/",
            "c",
            "\\0"
          ],
          "index": 1,
          "last": 1
        },
        "active": [
          "text",
          1
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            "/",
            "b",
            "/",
            "c",
            "\\0"
          ],
          "index": 2,
          "last": 1
        },
        "active": [
          "text",
          2
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            "/",
            "b",
            "/",
            "c",
            "\\0"
          ],
          "index": 3,
          "last": 3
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
            "a",
            "/",
            "b",
            "/",
            "c",
            "\\0"
          ],
          "index": 4,
          "last": 3
        },
        "active": [
          "text",
          4
        ]
      },
      {
        "step": 2,
        "values": {
          "text": [
            "a",
            "/",
            "b",
            "/",
            "c",
            "\\0"
          ],
          "return": 3
        },
        "active": [
          "text",
          5
        ]
      }
    ],
    "signature": "int last_separator(const char *text)"
  },
  {
    "id": "word_starts",
    "tags": [
      "strings",
      "loops"
    ],
    "text": {
      "en": {
        "title": "Count words separated by spaces",
        "description": "Count groups of non-space characters. Only the ordinary space separates words here.",
        "rules": [
          "Input text uses ASCII. A string ends at the special character \\0."
        ],
        "hints": [
          "What marks the beginning of a word?",
          "Trace two spaces between short words.",
          "At index zero there is no previous character to read."
        ],
        "steps": [
          "Start at index zero with zero words counted.",
          "Count a non-space at position zero or immediately after a space.",
          "Return the number of starts, even if the text ends with spaces."
        ]
      },
      "pt-BR": {
        "title": "Contar palavras separadas por espaços",
        "description": "Conte grupos de caracteres que não são espaços. Neste exercício, apenas o espaço comum separa palavras.",
        "rules": [
          "O texto usa caracteres ASCII. Uma string termina no caractere especial \\0."
        ],
        "hints": [
          "O que indica o início de uma palavra?",
          "Acompanhe duas palavras curtas com dois espaços entre elas.",
          "No índice zero, não há caractere anterior para ler."
        ],
        "steps": [
          "Comece no índice zero com o contador de palavras zerado.",
          "Conte um caractere diferente de espaço se estiver no início ou logo depois de um espaço.",
          "Devolva o número de inícios, mesmo que o texto termine com espaços."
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
          "a bc"
        ],
        "expected": "2",
        "target": "return",
        "body": "lab_number(word_starts(\"a bc\"));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          "   "
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(word_starts(\"   \"));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          " xy  z "
        ],
        "expected": "2",
        "target": "return",
        "body": "lab_number(word_starts(\" xy  z \"));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          ""
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(word_starts(\"\"));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "text": [
            "a",
            " ",
            "b",
            "c",
            "\\0"
          ],
          "count": 0
        }
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            " ",
            "b",
            "c",
            "\\0"
          ],
          "index": 0,
          "count": 1
        },
        "active": [
          "text",
          0
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            " ",
            "b",
            "c",
            "\\0"
          ],
          "index": 1,
          "count": 1
        },
        "active": [
          "text",
          1
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            " ",
            "b",
            "c",
            "\\0"
          ],
          "index": 2,
          "count": 2
        },
        "active": [
          "text",
          2
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            " ",
            "b",
            "c",
            "\\0"
          ],
          "index": 3,
          "count": 2
        },
        "active": [
          "text",
          3
        ]
      },
      {
        "step": 2,
        "values": {
          "text": [
            "a",
            " ",
            "b",
            "c",
            "\\0"
          ],
          "return": 2
        },
        "active": [
          "text",
          4
        ]
      }
    ],
    "signature": "int word_starts(const char *text)"
  },
  {
    "id": "fold_upper",
    "tags": [
      "strings",
      "characters",
      "pointers"
    ],
    "text": {
      "en": {
        "title": "Fold capitals to lowercase",
        "description": "Change ASCII uppercase letters to lowercase in place. Preserve other characters.",
        "rules": [
          "Input text uses ASCII. A string ends at the special character \\0."
        ],
        "hints": [
          "Which letters need changing?",
          "The distance between matching ASCII letter cases is constant.",
          "Try punctuation immediately after uppercase Z."
        ],
        "steps": [
          "Start at the first character of the writable text.",
          "If the letter is uppercase, add the distance between uppercase A and lowercase a.",
          "Advance and repeat until the string terminator. Leave the terminator in place."
        ]
      },
      "pt-BR": {
        "title": "Passar maiúsculas para minúsculas",
        "description": "Transforme as letras maiúsculas ASCII em minúsculas na própria string. Preserve os demais caracteres.",
        "rules": [
          "O texto usa caracteres ASCII. Uma string termina no caractere especial \\0."
        ],
        "hints": [
          "Quais letras precisam mudar?",
          "Na tabela ASCII, a distância entre uma maiúscula e sua minúscula é constante.",
          "Teste um sinal de pontuação logo depois de Z na tabela."
        ],
        "steps": [
          "Comece pelo primeiro caractere do texto que pode ser alterado.",
          "Se a letra for maiúscula, some a distância entre A e a.",
          "Avance e repita até o marcador de fim da string. Preserve esse marcador."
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
          "AzB"
        ],
        "expected": "azb",
        "target": "return",
        "body": "char text[5] = \"AzB\"; text[4] = '?'; fold_upper(text); if (text[4] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 4);"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          ""
        ],
        "expected": "",
        "target": "return",
        "body": "char text[2] = \"\"; text[1] = '?'; fold_upper(text); if (text[1] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 1);"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "1-Z"
        ],
        "expected": "1-z",
        "target": "return",
        "body": "char text[5] = \"1-Z\"; text[4] = '?'; fold_upper(text); if (text[4] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 4);"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "abc"
        ],
        "expected": "abc",
        "target": "return",
        "body": "char text[5] = \"abc\"; text[4] = '?'; fold_upper(text); if (text[4] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 4);"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "text": [
            "A",
            "z",
            "B",
            "\\0"
          ]
        }
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            "z",
            "B",
            "\\0"
          ],
          "index": 0
        },
        "active": [
          "text",
          0
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            "z",
            "B",
            "\\0"
          ],
          "index": 1
        },
        "active": [
          "text",
          1
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "a",
            "z",
            "b",
            "\\0"
          ],
          "index": 2
        },
        "active": [
          "text",
          2
        ]
      },
      {
        "step": 2,
        "values": {
          "text": [
            "a",
            "z",
            "b",
            "\\0"
          ]
        }
      }
    ],
    "signature": "void fold_upper(char *text)",
    "validation": {
      "!out-of-bounds": "changedGuard",
      "!missing-terminator": "missingTerminator"
    }
  },
  {
    "id": "mask_digits",
    "tags": [
      "strings",
      "characters",
      "pointers"
    ],
    "text": {
      "en": {
        "title": "Hide digits in place",
        "description": "Replace each ASCII digit with # in the original string.",
        "rules": [
          "Input text uses ASCII. A string ends at the special character \\0."
        ],
        "hints": [
          "Does the length change?",
          "Find the first and last characters in the digit range.",
          "The replacement occupies just one position."
        ],
        "steps": [
          "Start at the first character of the writable text.",
          "Replace the current character with # if it lies between the digit characters zero and nine.",
          "Advance and repeat until the string terminator. Leave the terminator in place."
        ]
      },
      "pt-BR": {
        "title": "Ocultar dígitos na string",
        "description": "Substitua cada dígito ASCII por # na string original.",
        "rules": [
          "O texto usa caracteres ASCII. Uma string termina no caractere especial \\0."
        ],
        "hints": [
          "O tamanho muda?",
          "Identifique o primeiro e o último caractere da faixa de dígitos.",
          "O símbolo de substituição ocupa uma única posição."
        ],
        "steps": [
          "Comece pelo primeiro caractere do texto que pode ser alterado.",
          "Troque o caractere atual por # se ele estiver entre os caracteres zero e nove.",
          "Avance e repita até o marcador de fim da string. Preserve esse marcador."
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
          "A7x"
        ],
        "expected": "A#x",
        "target": "return",
        "body": "char text[5] = \"A7x\"; text[4] = '?'; mask_digits(text); if (text[4] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 4);"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          ""
        ],
        "expected": "",
        "target": "return",
        "body": "char text[2] = \"\"; text[1] = '?'; mask_digits(text); if (text[1] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 1);"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "09"
        ],
        "expected": "##",
        "target": "return",
        "body": "char text[4] = \"09\"; text[3] = '?'; mask_digits(text); if (text[3] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 3);"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "a-b"
        ],
        "expected": "a-b",
        "target": "return",
        "body": "char text[5] = \"a-b\"; text[4] = '?'; mask_digits(text); if (text[4] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 4);"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "text": [
            "A",
            "7",
            "x",
            "\\0"
          ]
        }
      },
      {
        "step": 1,
        "values": {
          "text": [
            "A",
            "7",
            "x",
            "\\0"
          ],
          "index": 0
        },
        "active": [
          "text",
          0
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "A",
            "#",
            "x",
            "\\0"
          ],
          "index": 1
        },
        "active": [
          "text",
          1
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "A",
            "#",
            "x",
            "\\0"
          ],
          "index": 2
        },
        "active": [
          "text",
          2
        ]
      },
      {
        "step": 2,
        "values": {
          "text": [
            "A",
            "#",
            "x",
            "\\0"
          ]
        }
      }
    ],
    "signature": "void mask_digits(char *text)",
    "validation": {
      "!out-of-bounds": "changedGuard",
      "!missing-terminator": "missingTerminator"
    }
  },
  {
    "id": "title_initials",
    "tags": [
      "strings",
      "characters",
      "pointers"
    ],
    "text": {
      "en": {
        "title": "Capitalize word starts",
        "description": "Uppercase a lowercase ASCII letter at the start of each space-separated word. Preserve the rest.",
        "rules": [
          "Input text uses ASCII. A string ends at the special character \\0."
        ],
        "hints": [
          "How can the left neighbour identify a word start?",
          "A space just before a letter may signal a word start.",
          "A digit at the start of a word does not make the next letter an initial."
        ],
        "steps": [
          "Start at the first character of the writable text.",
          "At position zero or after a space, change a lowercase letter to uppercase.",
          "Advance and repeat until the string terminator. Leave the terminator in place."
        ]
      },
      "pt-BR": {
        "title": "Maiúsculas no início de palavras",
        "description": "Transforme em maiúscula a letra ASCII minúscula que iniciar cada palavra separada por espaço. Preserve o restante.",
        "rules": [
          "O texto usa caracteres ASCII. Uma string termina no caractere especial \\0."
        ],
        "hints": [
          "Como o vizinho à esquerda indica o início da palavra?",
          "Um espaço logo antes da letra pode indicar início de palavra.",
          "Um dígito no início da palavra não transforma a próxima letra em inicial."
        ],
        "steps": [
          "Comece pelo primeiro caractere do texto que pode ser alterado.",
          "Na posição zero ou após um espaço, transforme a letra minúscula em maiúscula.",
          "Avance e repita até o marcador de fim da string. Preserve esse marcador."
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
          "a b"
        ],
        "expected": "A B",
        "target": "return",
        "body": "char text[5] = \"a b\"; text[4] = '?'; title_initials(text); if (text[4] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 4);"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          ""
        ],
        "expected": "",
        "target": "return",
        "body": "char text[2] = \"\"; text[1] = '?'; title_initials(text); if (text[1] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 1);"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "  joAO 2a"
        ],
        "expected": "  JoAO 2a",
        "target": "return",
        "body": "char text[11] = \"  joAO 2a\"; text[10] = '?'; title_initials(text); if (text[10] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 10);"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "X"
        ],
        "expected": "X",
        "target": "return",
        "body": "char text[3] = \"X\"; text[2] = '?'; title_initials(text); if (text[2] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(text, 2);"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "text": [
            "a",
            " ",
            "b",
            "\\0"
          ]
        }
      },
      {
        "step": 1,
        "values": {
          "text": [
            "A",
            " ",
            "b",
            "\\0"
          ],
          "index": 0
        },
        "active": [
          "text",
          0
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "A",
            " ",
            "b",
            "\\0"
          ],
          "index": 1
        },
        "active": [
          "text",
          1
        ]
      },
      {
        "step": 1,
        "values": {
          "text": [
            "A",
            " ",
            "B",
            "\\0"
          ],
          "index": 2
        },
        "active": [
          "text",
          2
        ]
      },
      {
        "step": 2,
        "values": {
          "text": [
            "A",
            " ",
            "B",
            "\\0"
          ]
        }
      }
    ],
    "signature": "void title_initials(char *text)",
    "validation": {
      "!out-of-bounds": "changedGuard",
      "!missing-terminator": "missingTerminator"
    }
  },
  {
    "id": "shared_start",
    "tags": [
      "strings",
      "loops"
    ],
    "text": {
      "en": {
        "title": "Shared beginning",
        "description": "Return how many initial characters the two strings share, respecting case.",
        "rules": [
          "Input text uses ASCII. A string ends at the special character \\0."
        ],
        "hints": [
          "Can the comparison stop early?",
          "Keep the two indices aligned.",
          "Identical strings should stop at the terminator without counting it."
        ],
        "steps": [
          "Set one index to zero for both strings.",
          "Advance while both characters match and the left string has not ended.",
          "Return the index of the first difference or end."
        ]
      },
      "pt-BR": {
        "title": "Início em comum",
        "description": "Devolva quantos caracteres iniciais as duas strings têm em comum, diferenciando maiúsculas de minúsculas.",
        "rules": [
          "O texto usa caracteres ASCII. Uma string termina no caractere especial \\0."
        ],
        "hints": [
          "A comparação pode terminar antes do fim?",
          "Mantenha alinhadas as posições dos dois textos.",
          "Strings iguais devem parar no terminador sem contá-lo."
        ],
        "steps": [
          "Use um índice iniciado em zero para as duas strings.",
          "Avance enquanto os caracteres forem iguais e a string da esquerda ainda não tiver terminado.",
          "Devolva o índice da primeira diferença ou do fim."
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
          "cape",
          "casa"
        ],
        "expected": "2",
        "target": "return",
        "body": "lab_number(shared_start(\"cape\", \"casa\"));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          "",
          "a"
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(shared_start(\"\", \"a\"));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "aa",
          "aa"
        ],
        "expected": "2",
        "target": "return",
        "body": "lab_number(shared_start(\"aa\", \"aa\"));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "abc",
          "a"
        ],
        "expected": "1",
        "target": "return",
        "body": "lab_number(shared_start(\"abc\", \"a\"));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "left": [
            "c",
            "a",
            "p",
            "e"
          ],
          "right": [
            "c",
            "a",
            "s",
            "a"
          ]
        }
      },
      {
        "step": 1,
        "values": {
          "left": [
            "c",
            "a",
            "p",
            "e"
          ],
          "right": [
            "c",
            "a",
            "s",
            "a"
          ],
          "index": 0,
          "equal": true
        },
        "active": [
          "left",
          0
        ]
      },
      {
        "step": 1,
        "values": {
          "left": [
            "c",
            "a",
            "p",
            "e"
          ],
          "right": [
            "c",
            "a",
            "s",
            "a"
          ],
          "index": 1,
          "equal": true
        },
        "active": [
          "left",
          1
        ]
      },
      {
        "step": 1,
        "values": {
          "left": [
            "c",
            "a",
            "p",
            "e"
          ],
          "right": [
            "c",
            "a",
            "s",
            "a"
          ],
          "index": 2,
          "equal": false
        },
        "active": [
          "left",
          2
        ]
      },
      {
        "step": 2,
        "values": {
          "return": 2
        }
      }
    ],
    "signature": "int shared_start(const char *left, const char *right)"
  },
  {
    "id": "copy_initial_word",
    "tags": [
      "strings",
      "pointers"
    ],
    "text": {
      "en": {
        "title": "Copy the first word",
        "description": "Copy characters from src into dest until a space or the terminator. End dest with a terminator. The separate destination has room for the whole source plus its terminator.",
        "rules": [
          "Input text uses ASCII. A string ends at the special character \\0."
        ],
        "hints": [
          "When should the copy stop?",
          "Track the next free position in the destination.",
          "Even an empty word needs a terminator in dest."
        ],
        "steps": [
          "Start both strings at position zero.",
          "Copy one character and advance while it is neither a space nor the terminator.",
          "Write the terminator in the next destination position."
        ]
      },
      "pt-BR": {
        "title": "Copiar a primeira palavra",
        "description": "Copie caracteres de src para dest até um espaço ou o fim da string. Termine dest com o marcador de fim. O destino é separado e comporta toda a origem e seu terminador.",
        "rules": [
          "O texto usa caracteres ASCII. Uma string termina no caractere especial \\0."
        ],
        "hints": [
          "Quando a cópia deve parar?",
          "Acompanhe a próxima posição livre no destino.",
          "Mesmo uma palavra vazia precisa de um terminador em dest."
        ],
        "steps": [
          "Comece na posição zero das duas strings.",
          "Copie um caractere e avance enquanto ele for diferente de espaço e do marcador de fim.",
          "Escreva o terminador na próxima posição do destino."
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
          "hi all"
        ],
        "expected": "hi",
        "target": "return",
        "body": "char dest[8]; memset(dest, 63, sizeof dest); copy_initial_word(dest, \"hi all\"); if (dest[7] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(dest, 7);"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          " test"
        ],
        "expected": "",
        "target": "return",
        "body": "char dest[7]; memset(dest, 63, sizeof dest); copy_initial_word(dest, \" test\"); if (dest[6] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(dest, 6);"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          ""
        ],
        "expected": "",
        "target": "return",
        "body": "char dest[2]; memset(dest, 63, sizeof dest); copy_initial_word(dest, \"\"); if (dest[1] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(dest, 1);"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "solo"
        ],
        "expected": "solo",
        "target": "return",
        "body": "char dest[6]; memset(dest, 63, sizeof dest); copy_initial_word(dest, \"solo\"); if (dest[5] != 63) lab_text(\"!out-of-bounds\"); else lab_bounded_text(dest, 5);"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "src": [
            "h",
            "i",
            " ",
            "a",
            "l",
            "l"
          ],
          "index": 0
        }
      },
      {
        "step": 1,
        "values": {
          "dest": [
            "h"
          ],
          "index": 0,
          "src": [
            "h",
            "i",
            " ",
            "a",
            "l",
            "l"
          ]
        },
        "active": [
          "dest",
          0
        ]
      },
      {
        "step": 1,
        "values": {
          "dest": [
            "h",
            "i"
          ],
          "index": 1,
          "src": [
            "h",
            "i",
            " ",
            "a",
            "l",
            "l"
          ]
        },
        "active": [
          "dest",
          1
        ]
      },
      {
        "step": 2,
        "values": {
          "dest": [
            "h",
            "i",
            "\\0"
          ]
        },
        "active": [
          "dest",
          2
        ]
      }
    ],
    "signature": "void copy_initial_word(char *dest, const char *src)",
    "validation": {
      "!out-of-bounds": "changedGuard",
      "!missing-terminator": "missingTerminator"
    }
  },
  {
    "id": "alternate_output",
    "tags": [
      "output",
      "strings",
      "loops"
    ],
    "text": {
      "en": {
        "title": "Print alternate positions",
        "description": "With exactly one argument, print characters at indices 0, 2, 4 and so on. Always finish with a newline.",
        "rules": [
          "Write to standard output. Return zero.",
          "The text argument uses ASCII.",
          "ac counts all arguments, including the program name. av[1] is the first argument you type, when present."
        ],
        "hints": [
          "Where does the first position fall?",
          "Test whether the index is even.",
          "Read one position at a time so you never skip the terminator."
        ],
        "steps": [
          "Start the index at zero and check ac.",
          "Visit each character and write it only when the index is even.",
          "Write a newline after the loop."
        ]
      },
      "pt-BR": {
        "title": "Imprimir posições alternadas",
        "description": "Com exatamente um argumento, imprima os caracteres dos índices 0, 2, 4 e assim por diante. Sempre termine com uma quebra de linha.",
        "rules": [
          "Escreva na saída padrão. Termine com código zero.",
          "O argumento de texto usa caracteres ASCII.",
          "ac conta todos os argumentos, incluindo o nome do programa. av[1] é o primeiro argumento digitado, quando existe."
        ],
        "hints": [
          "Em qual posição fica o primeiro caractere?",
          "Teste se o índice é par.",
          "Leia uma posição por vez para não pular o terminador."
        ],
        "steps": [
          "Comece o índice em zero e confira ac.",
          "Visite cada caractere e escreva-o somente se o índice for par.",
          "Escreva uma quebra de linha depois do laço."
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
          "lamp"
        ],
        "expected": "lm\n",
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
          "a"
        ],
        "expected": "a\n",
        "target": "stdout"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "aa",
          "bb"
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
          "text": [
            "l",
            "a",
            "m",
            "p"
          ]
        }
      },
      {
        "step": 1,
        "values": {
          "index": 0,
          "stdout": "l"
        }
      },
      {
        "step": 1,
        "values": {
          "index": 1,
          "stdout": "l"
        }
      },
      {
        "step": 1,
        "values": {
          "index": 2,
          "stdout": "lm"
        }
      },
      {
        "step": 1,
        "values": {
          "index": 3,
          "stdout": "lm"
        }
      },
      {
        "step": 2,
        "values": {
          "stdout": "lm\n"
        }
      }
    ]
  },
  {
    "id": "decimal_prefix",
    "tags": [
      "strings",
      "operators"
    ],
    "text": {
      "en": {
        "title": "Read a decimal prefix",
        "description": "Read leading digits as a nonnegative integer and stop at the first other character. Return zero if the first character is not a digit. The prefix contains at most four digits.",
        "rules": [
          "Input text uses ASCII. A string ends at the special character \\0."
        ],
        "hints": [
          "How does adding a digit on the right change a number?",
          "Imagine reading 32 as three tens followed by two units.",
          "Once you meet a letter, later digits do not contribute."
        ],
        "steps": [
          "Start with a value and an index of zero.",
          "For each leading digit, multiply the value by ten and add the new digit as a number.",
          "Return the value as soon as the next character is not a digit."
        ]
      },
      "pt-BR": {
        "title": "Ler o início decimal",
        "description": "Leia os dígitos iniciais como um inteiro não negativo e pare no primeiro outro caractere. Devolva zero se o primeiro caractere não for um dígito. O prefixo tem até quatro dígitos.",
        "rules": [
          "O texto usa caracteres ASCII. Uma string termina no caractere especial \\0."
        ],
        "hints": [
          "Como um novo dígito à direita altera um número?",
          "Pense em 32 como três dezenas seguidas de duas unidades.",
          "Depois da primeira letra, os dígitos seguintes não entram no valor."
        ],
        "steps": [
          "Comece com o valor e o índice em zero.",
          "Para cada dígito inicial, multiplique o valor por dez e some o novo dígito como número.",
          "Devolva o valor assim que o próximo caractere deixar de ser um dígito."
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
          "32a4"
        ],
        "expected": "32",
        "target": "return",
        "body": "lab_number(decimal_prefix(\"32a4\"));"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          ""
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(decimal_prefix(\"\"));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "x8"
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(decimal_prefix(\"x8\"));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "007"
        ],
        "expected": "7",
        "target": "return",
        "body": "lab_number(decimal_prefix(\"007\"));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "value": 0
        }
      },
      {
        "step": 1,
        "values": {
          "mark": "3",
          "value": 3
        }
      },
      {
        "step": 1,
        "values": {
          "mark": "2",
          "value": 32
        }
      },
      {
        "step": 2,
        "values": {
          "mark": "a",
          "return": 32
        }
      }
    ],
    "signature": "int decimal_prefix(const char *text)"
  }
];
