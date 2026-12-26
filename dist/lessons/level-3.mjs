export default [
  {
    "id": "sort_by_magnitude",
    "tags": [
      "arrays",
      "algorithms"
    ],
    "text": {
      "en": {
        "title": "Sort by distance from zero",
        "description": "Sort by increasing absolute value. Preserve the original order of elements at equal distances.",
        "rules": [
          "The array contains count integers between -100 and 100. Count ranges from 0 to 100."
        ],
        "hints": [
          "In what situation should neighbours stay in order?",
          "Try comparing a negative number with a positive number of the same magnitude.",
          "Exchanging equal distances breaks their original order."
        ],
        "steps": [
          "Make a pass comparing neighbours from left to right.",
          "In each pass, exchange neighbouring values only when the left distance is greater.",
          "Repeat passes until a full pass makes no exchange."
        ]
      },
      "pt-BR": {
        "title": "Ordenar pela distância até zero",
        "description": "Ordene pela distância crescente até zero. Preserve a ordem original de elementos à mesma distância.",
        "rules": [
          "O array contém count inteiros entre -100 e 100. O tamanho varia de 0 a 100."
        ],
        "hints": [
          "Quando dois vizinhos devem manter sua ordem?",
          "Experimente comparar um negativo com um positivo de mesma magnitude.",
          "Trocar valores com distâncias iguais altera sua ordem original."
        ],
        "steps": [
          "Faça uma passagem comparando vizinhos da esquerda para a direita.",
          "A cada passagem, troque dois vizinhos apenas quando a distância do valor à esquerda for maior.",
          "Repita as passagens até que uma passagem inteira não faça trocas."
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
            -5,
            2,
            -2,
            0
          ],
          4
        ],
        "expected": "[0, 2, -2, -5]",
        "target": "return",
        "body": "int storage[] = {-9999, -5, 2, -2, 0, 9999}; int *values = storage + 1; sort_by_magnitude(values, 4); if (storage[0] != -9999 || storage[5] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 4);"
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
        "body": "int storage[] = {-9999, 9999}; int *values = storage + 1; sort_by_magnitude(values, 0); if (storage[0] != -9999 || storage[1] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 0);"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          [
            3,
            -3
          ],
          2
        ],
        "expected": "[3, -3]",
        "target": "return",
        "body": "int storage[] = {-9999, 3, -3, 9999}; int *values = storage + 1; sort_by_magnitude(values, 2); if (storage[0] != -9999 || storage[3] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 2);"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          [
            -1
          ],
          1
        ],
        "expected": "[-1]",
        "target": "return",
        "body": "int storage[] = {-9999, -1, 9999}; int *values = storage + 1; sort_by_magnitude(values, 1); if (storage[0] != -9999 || storage[2] != 9999) lab_text(\"!out-of-bounds\"); else lab_ints(values, 1);"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "values": [
            -5,
            2,
            -2,
            0
          ]
        }
      },
      {
        "step": 1,
        "values": {
          "values": [
            2,
            -2,
            0,
            -5
          ],
          "pass": 1
        }
      },
      {
        "step": 1,
        "values": {
          "values": [
            2,
            0,
            -2,
            -5
          ],
          "pass": 2
        }
      },
      {
        "step": 1,
        "values": {
          "values": [
            0,
            2,
            -2,
            -5
          ],
          "pass": 3
        }
      },
      {
        "step": 2,
        "values": {
          "pass": 4,
          "changed": false,
          "values": [
            0,
            2,
            -2,
            -5
          ]
        }
      }
    ],
    "signature": "void sort_by_magnitude(int *values, int count)",
    "validation": {
      "!out-of-bounds": "changedGuard"
    }
  },
  {
    "id": "distinct_sorted",
    "tags": [
      "arrays",
      "algorithms"
    ],
    "text": {
      "en": {
        "title": "Count distinct sorted values",
        "description": "In a nondecreasing array return the number of distinct values.",
        "rules": [
          "The array contains count integers between -100 and 100. Count ranges from 0 to 100."
        ],
        "hints": [
          "Where do equal values appear after sorting?",
          "Each new value starts a group in sorted data.",
          "An empty array contains no groups."
        ],
        "steps": [
          "Start the counter at zero.",
          "Count the first value and every later value that differs from its predecessor.",
          "Return the number of groups visited."
        ]
      },
      "pt-BR": {
        "title": "Contar valores distintos em ordem",
        "description": "Em um array em ordem não decrescente, devolva a quantidade de valores distintos.",
        "rules": [
          "O array contém count inteiros entre -100 e 100. O tamanho varia de 0 a 100."
        ],
        "hints": [
          "Onde ficam os valores iguais após a ordenação?",
          "Em dados ordenados, cada novo valor inicia um grupo.",
          "Um array vazio não contém grupos."
        ],
        "steps": [
          "Comece o contador em zero.",
          "Conte o primeiro valor e cada valor posterior que for diferente do anterior.",
          "Devolva o número de grupos visitados."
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
            -1,
            -1,
            2,
            2,
            5
          ],
          5
        ],
        "expected": "3",
        "target": "return",
        "body": "int values[] = {-1, -1, 2, 2, 5}; lab_number(distinct_sorted(values, 5));"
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
        "body": "int values[] = {0}; lab_number(distinct_sorted(values, 0));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          [
            3,
            3,
            3
          ],
          3
        ],
        "expected": "1",
        "target": "return",
        "body": "int values[] = {3, 3, 3}; lab_number(distinct_sorted(values, 3));"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          [
            1,
            2
          ],
          2
        ],
        "expected": "2",
        "target": "return",
        "body": "int values[] = {1, 2}; lab_number(distinct_sorted(values, 2));"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "values": [
            -1,
            -1,
            2,
            2,
            5
          ],
          "groups": 0
        }
      },
      {
        "step": 1,
        "values": {
          "values": [
            -1,
            -1,
            2,
            2,
            5
          ],
          "index": 0,
          "groups": 1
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
            -1,
            -1,
            2,
            2,
            5
          ],
          "index": 1,
          "groups": 1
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
            -1,
            -1,
            2,
            2,
            5
          ],
          "index": 2,
          "groups": 2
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
            -1,
            -1,
            2,
            2,
            5
          ],
          "index": 3,
          "groups": 2
        },
        "active": [
          "values",
          3
        ]
      },
      {
        "step": 1,
        "values": {
          "values": [
            -1,
            -1,
            2,
            2,
            5
          ],
          "index": 4,
          "groups": 3
        },
        "active": [
          "values",
          4
        ]
      },
      {
        "step": 2,
        "values": {
          "return": 3
        }
      }
    ],
    "signature": "int distinct_sorted(const int *values, int count)"
  },
  {
    "id": "copy_after_colon",
    "tags": [
      "memory",
      "strings",
      "pointers"
    ],
    "text": {
      "en": {
        "title": "Copy after the first colon",
        "description": "Allocate a copy of everything after the first colon. With no colon, return an allocated empty string.",
        "rules": [
          "Return a separate allocated string, including for empty output. Preserve src and return NULL if allocation fails.",
          "src is a valid string of at most 100 ASCII characters. The caller frees the copy."
        ],
        "hints": [
          "Where should the copy begin?",
          "The first colon determines the whole suffix.",
          "Even a suffix of length zero needs room for its terminator."
        ],
        "steps": [
          "Find the first colon or the end. Move past the colon if present.",
          "Measure the remaining text and reserve space for it plus the terminator.",
          "If allocation succeeds, copy the suffix and its terminator and return the new string."
        ]
      },
      "pt-BR": {
        "title": "Copiar após o primeiro sinal de dois-pontos",
        "description": "Aloque uma cópia de tudo que vem após o primeiro sinal de dois-pontos. Sem esse sinal, devolva uma string vazia alocada.",
        "rules": [
          "Devolva uma string alocada separadamente, inclusive se o resultado for vazio. Preserve src e devolva NULL se a alocação falhar.",
          "src é uma string válida de até 100 caracteres ASCII. Quem chama a função libera a cópia."
        ],
        "hints": [
          "Onde a cópia deve começar?",
          "O primeiro sinal de dois-pontos determina todo o sufixo.",
          "Mesmo um sufixo de tamanho zero precisa de espaço para o terminador."
        ],
        "steps": [
          "Encontre o primeiro sinal de dois-pontos ou o fim. Avance além do sinal se ele existir.",
          "Meça o texto restante e reserve espaço para ele e o terminador.",
          "Se a alocação funcionar, copie o sufixo com seu terminador e devolva a nova string."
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
          "id:ab"
        ],
        "expected": "ab",
        "target": "return",
        "body": "char src[] = \"id:ab\"; char *result = copy_after_colon(src); if (result && strcmp(src, \"id:ab\") == 0 && result != src) { lab_text(result); free(result); } else lab_text(\"INVALID\");"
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
        "body": "char src[] = \"\"; char *result = copy_after_colon(src); if (result && strcmp(src, \"\") == 0 && result != src) { lab_text(result); free(result); } else lab_text(\"INVALID\");"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "xy"
        ],
        "expected": "",
        "target": "return",
        "body": "char src[] = \"xy\"; char *result = copy_after_colon(src); if (result && strcmp(src, \"xy\") == 0 && result != src) { lab_text(result); free(result); } else lab_text(\"INVALID\");"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "a:b:c"
        ],
        "expected": "b:c",
        "target": "return",
        "body": "char src[] = \"a:b:c\"; char *result = copy_after_colon(src); if (result && strcmp(src, \"a:b:c\") == 0 && result != src) { lab_text(result); free(result); } else lab_text(\"INVALID\");"
      }
    ],
    "allowed": [
      "malloc"
    ],
    "includes": "#include <stdlib.h>\n",
    "trace": [
      {
        "step": 0,
        "values": {
          "src": [
            "i",
            "d",
            ":",
            "a",
            "b",
            "\\0"
          ],
          "start": 3
        },
        "active": [
          "src",
          3
        ]
      },
      {
        "step": 1,
        "values": {
          "length": 2,
          "slots": 3
        }
      },
      {
        "step": 2,
        "values": {
          "copy": [
            "a",
            "b",
            "\\0"
          ]
        }
      }
    ],
    "signature": "char *copy_after_colon(const char *src)"
  },
  {
    "id": "double_marks",
    "tags": [
      "memory",
      "strings",
      "pointers"
    ],
    "text": {
      "en": {
        "title": "Duplicate each slash",
        "description": "Allocate a copy with each / written twice. Preserve all other characters.",
        "rules": [
          "Return a separate allocated string, including for empty output. Preserve src and return NULL if allocation fails.",
          "src is a valid string of at most 100 ASCII characters. The caller frees the copy."
        ],
        "hints": [
          "Which characters need an extra position?",
          "A first pass can measure the result before you write anything.",
          "The output index may grow faster than the input index."
        ],
        "steps": [
          "Count one output position per character and one extra per slash.",
          "Allocate that count plus one and write each character, writing slashes twice.",
          "Finish with a terminator and return the new string."
        ]
      },
      "pt-BR": {
        "title": "Duplicar cada barra",
        "description": "Aloque uma cópia em que cada / apareça duas vezes. Preserve os outros caracteres.",
        "rules": [
          "Devolva uma string alocada separadamente, inclusive se o resultado for vazio. Preserve src e devolva NULL se a alocação falhar.",
          "src é uma string válida de até 100 caracteres ASCII. Quem chama a função libera a cópia."
        ],
        "hints": [
          "Quais caracteres precisam de uma posição extra?",
          "Uma primeira passagem pode medir o resultado antes de escrever.",
          "O índice da saída pode crescer mais rápido que o da entrada."
        ],
        "steps": [
          "Conte uma posição de saída por caractere e mais uma por barra.",
          "Aloque essa quantidade mais uma posição e copie cada caractere, escrevendo barras duas vezes.",
          "Termine com o marcador de fim e devolva a nova string."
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
          "a/b"
        ],
        "expected": "a//b",
        "target": "return",
        "body": "char src[] = \"a/b\"; char *result = double_marks(src); if (result && strcmp(src, \"a/b\") == 0 && result != src) { lab_text(result); free(result); } else lab_text(\"INVALID\");"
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
        "body": "char src[] = \"\"; char *result = double_marks(src); if (result && strcmp(src, \"\") == 0 && result != src) { lab_text(result); free(result); } else lab_text(\"INVALID\");"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "//"
        ],
        "expected": "////",
        "target": "return",
        "body": "char src[] = \"//\"; char *result = double_marks(src); if (result && strcmp(src, \"//\") == 0 && result != src) { lab_text(result); free(result); } else lab_text(\"INVALID\");"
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
        "body": "char src[] = \"abc\"; char *result = double_marks(src); if (result && strcmp(src, \"abc\") == 0 && result != src) { lab_text(result); free(result); } else lab_text(\"INVALID\");"
      }
    ],
    "allowed": [
      "malloc"
    ],
    "includes": "#include <stdlib.h>\n",
    "trace": [
      {
        "step": 0,
        "values": {
          "src": "a/b",
          "length": 4
        }
      },
      {
        "step": 1,
        "values": {
          "copy": [
            "a"
          ],
          "next": 1,
          "slots": 5
        }
      },
      {
        "step": 1,
        "values": {
          "copy": [
            "a",
            "/",
            "/"
          ],
          "next": 3
        }
      },
      {
        "step": 1,
        "values": {
          "copy": [
            "a",
            "/",
            "/",
            "b"
          ],
          "next": 4
        }
      },
      {
        "step": 2,
        "values": {
          "copy": [
            "a",
            "/",
            "/",
            "b",
            "\\0"
          ]
        }
      }
    ],
    "signature": "char *double_marks(const char *src)"
  },
  {
    "id": "slice_window",
    "tags": [
      "memory",
      "strings",
      "pointers"
    ],
    "text": {
      "en": {
        "title": "Copy a window of text",
        "description": "Copy up to width characters starting at index start. If start reaches or exceeds the length, return an empty copy. Both numbers are between 0 and 100.",
        "rules": [
          "Return a separate allocated string, including for empty output. Preserve src and return NULL if allocation fails.",
          "src is a valid string of at most 100 ASCII characters. The caller frees the copy."
        ],
        "hints": [
          "Which two limits can stop the copy?",
          "Draw the requested window on a short string.",
          "A valid starting index does not guarantee that the entire requested width exists."
        ],
        "steps": [
          "Advance to the start index or the terminator, whichever comes first.",
          "Count up to width characters that are still available and allocate space including the terminator.",
          "Copy the counted characters, append a terminator and return the new string."
        ]
      },
      "pt-BR": {
        "title": "Copiar um trecho de texto",
        "description": "Copie até width caracteres a partir do índice start. Se start alcançar ou ultrapassar o tamanho, devolva uma cópia vazia. Ambos os números ficam entre 0 e 100.",
        "rules": [
          "Devolva uma string alocada separadamente, inclusive se o resultado for vazio. Preserve src e devolva NULL se a alocação falhar.",
          "src é uma string válida de até 100 caracteres ASCII. Quem chama a função libera a cópia."
        ],
        "hints": [
          "Quais dois limites podem encerrar a cópia?",
          "Desenhe o trecho pedido sobre uma string curta.",
          "Um índice inicial válido não garante que toda a largura pedida esteja disponível."
        ],
        "steps": [
          "Avance até o índice inicial ou o terminador, o que vier primeiro.",
          "Conte até width caracteres disponíveis e aloque espaço para eles e o terminador.",
          "Copie os caracteres contados, acrescente o terminador e devolva a nova string."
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
          "olive",
          1,
          3
        ],
        "expected": "liv",
        "target": "return",
        "body": "char src[] = \"olive\"; char *result = slice_window(src, 1, 3); if (result && strcmp(src, \"olive\") == 0 && result != src) { lab_text(result); free(result); } else lab_text(\"INVALID\");"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          "a",
          4,
          2
        ],
        "expected": "",
        "target": "return",
        "body": "char src[] = \"a\"; char *result = slice_window(src, 4, 2); if (result && strcmp(src, \"a\") == 0 && result != src) { lab_text(result); free(result); } else lab_text(\"INVALID\");"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          "abc",
          2,
          9
        ],
        "expected": "c",
        "target": "return",
        "body": "char src[] = \"abc\"; char *result = slice_window(src, 2, 9); if (result && strcmp(src, \"abc\") == 0 && result != src) { lab_text(result); free(result); } else lab_text(\"INVALID\");"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          "abc",
          0,
          0
        ],
        "expected": "",
        "target": "return",
        "body": "char src[] = \"abc\"; char *result = slice_window(src, 0, 0); if (result && strcmp(src, \"abc\") == 0 && result != src) { lab_text(result); free(result); } else lab_text(\"INVALID\");"
      }
    ],
    "allowed": [
      "malloc"
    ],
    "includes": "#include <stdlib.h>\n",
    "trace": [
      {
        "step": 0,
        "values": {
          "src": [
            "o",
            "l",
            "i",
            "v",
            "e"
          ],
          "start": 1
        },
        "active": [
          "src",
          1
        ]
      },
      {
        "step": 1,
        "values": {
          "width": 3,
          "length": 3,
          "slots": 4
        }
      },
      {
        "step": 2,
        "values": {
          "copy": [
            "l",
            "i",
            "v",
            "\\0"
          ]
        }
      }
    ],
    "signature": "char *slice_window(const char *src, int start, int width)"
  },
  {
    "id": "list_first_negative",
    "tags": [
      "structures",
      "pointers"
    ],
    "text": {
      "en": {
        "title": "Locate a negative node",
        "description": "Return the index of the first negative value in a linked list. Return -1 if all values are nonnegative or the list is empty.",
        "rules": [
          "The list has at most 100 nodes and ends at NULL. Preserve all links."
        ],
        "hints": [
          "How can you tell whether a node exists?",
          "Keep an index alongside the pointer that walks the list.",
          "Check for the end before trying to read the node value."
        ],
        "steps": [
          "Point to the first node and start the index at zero.",
          "At each node, return its index if its value is negative. Otherwise follow next and increment the index.",
          "At the end return minus one."
        ]
      },
      "pt-BR": {
        "title": "Localizar um nó negativo",
        "description": "Devolva o índice do primeiro valor negativo em uma lista encadeada. Devolva -1 se todos forem não negativos ou a lista estiver vazia.",
        "rules": [
          "A lista tem até 100 nós e termina em NULL. Preserve todas as ligações."
        ],
        "hints": [
          "Como saber se um nó existe?",
          "Mantenha um índice junto ao ponteiro que percorre a lista.",
          "Confira se chegou ao fim antes de tentar ler o valor do nó."
        ],
        "steps": [
          "Aponte para o primeiro nó e comece o índice em zero.",
          "Em cada nó, devolva o índice se o valor for negativo. Caso contrário, siga next e aumente o índice.",
          "Ao chegar ao fim, devolva menos um."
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
            3,
            0,
            -2
          ]
        ],
        "expected": "2",
        "target": "return",
        "body": "struct log_entry nodes[] = {{3, &nodes[1]}, {0, &nodes[2]}, {-2, NULL}}; int measured = list_first_negative(nodes); if (nodes[0].value == 3 && nodes[0].next == &nodes[1] && nodes[1].value == 0 && nodes[1].next == &nodes[2] && nodes[2].value == -2 && nodes[2].next == NULL) lab_number(measured); else lab_text(\"!list-changed\");"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          []
        ],
        "expected": "-1",
        "target": "return",
        "body": "lab_number(list_first_negative(NULL));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          [
            0,
            5
          ]
        ],
        "expected": "-1",
        "target": "return",
        "body": "struct log_entry nodes[] = {{0, &nodes[1]}, {5, NULL}}; int measured = list_first_negative(nodes); if (nodes[0].value == 0 && nodes[0].next == &nodes[1] && nodes[1].value == 5 && nodes[1].next == NULL) lab_number(measured); else lab_text(\"!list-changed\");"
      },
      {
        "name": {
          "en": "Example 4",
          "pt-BR": "Exemplo 4"
        },
        "args": [
          [
            -3
          ]
        ],
        "expected": "0",
        "target": "return",
        "body": "struct log_entry nodes[] = {{-3, NULL}}; int measured = list_first_negative(nodes); if (nodes[0].value == -3 && nodes[0].next == NULL) lab_number(measured); else lab_text(\"!list-changed\");"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "head": "node[0]",
          "value": 3,
          "index": 0
        }
      },
      {
        "step": 1,
        "values": {
          "head": "node[1]",
          "value": 0,
          "index": 1
        }
      },
      {
        "step": 1,
        "values": {
          "head": "node[2]",
          "value": -2,
          "index": 2
        }
      },
      {
        "step": 2,
        "values": {
          "return": 2
        }
      }
    ],
    "signature": "int list_first_negative(const struct log_entry *head)",
    "listHeader": true,
    "validation": {
      "!list-changed": "changedList"
    }
  },
  {
    "id": "list_rises",
    "tags": [
      "structures",
      "pointers"
    ],
    "text": {
      "en": {
        "title": "Count rises between nodes",
        "description": "Count links whose next node has a strictly larger value than the current node.",
        "rules": [
          "The list has at most 100 nodes and ends at NULL. Preserve all links."
        ],
        "hints": [
          "How many nodes are needed for a comparison?",
          "To compare two values you need the current node and its successor.",
          "The final node has no outgoing pair to count."
        ],
        "steps": [
          "Start at the head with a count of zero.",
          "While a next node exists, compare its value with the current one. Count each increase.",
          "Move to the next node after each comparison and return the final count."
        ]
      },
      "pt-BR": {
        "title": "Contar aumentos entre nós",
        "description": "Conte as ligações nas quais o próximo nó tem um valor estritamente maior que o atual.",
        "rules": [
          "A lista tem até 100 nós e termina em NULL. Preserve todas as ligações."
        ],
        "hints": [
          "Quantos nós são necessários para fazer uma comparação?",
          "Para comparar dois valores, é preciso ter o nó atual e o seguinte.",
          "O último nó não tem um par seguinte para contar."
        ],
        "steps": [
          "Comece no início da lista com o contador em zero.",
          "Enquanto houver um próximo nó, compare o valor dele com o atual. Conte cada aumento.",
          "Avance ao próximo nó após cada comparação e devolva a contagem final."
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
            5,
            3,
            4
          ]
        ],
        "expected": "2",
        "target": "return",
        "body": "struct log_entry nodes[] = {{1, &nodes[1]}, {5, &nodes[2]}, {3, &nodes[3]}, {4, NULL}}; int measured = list_rises(nodes); if (nodes[0].value == 1 && nodes[0].next == &nodes[1] && nodes[1].value == 5 && nodes[1].next == &nodes[2] && nodes[2].value == 3 && nodes[2].next == &nodes[3] && nodes[3].value == 4 && nodes[3].next == NULL) lab_number(measured); else lab_text(\"!list-changed\");"
      },
      {
        "name": {
          "en": "Example 2",
          "pt-BR": "Exemplo 2"
        },
        "args": [
          []
        ],
        "expected": "0",
        "target": "return",
        "body": "lab_number(list_rises(NULL));"
      },
      {
        "name": {
          "en": "Alternative input",
          "pt-BR": "Outra entrada"
        },
        "args": [
          [
            5
          ]
        ],
        "expected": "0",
        "target": "return",
        "body": "struct log_entry nodes[] = {{5, NULL}}; int measured = list_rises(nodes); if (nodes[0].value == 5 && nodes[0].next == NULL) lab_number(measured); else lab_text(\"!list-changed\");"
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
          ]
        ],
        "expected": "0",
        "target": "return",
        "body": "struct log_entry nodes[] = {{2, &nodes[1]}, {2, NULL}}; int measured = list_rises(nodes); if (nodes[0].value == 2 && nodes[0].next == &nodes[1] && nodes[1].value == 2 && nodes[1].next == NULL) lab_number(measured); else lab_text(\"!list-changed\");"
      }
    ],
    "allowed": [],
    "includes": "",
    "trace": [
      {
        "step": 0,
        "values": {
          "head": "node[0]",
          "rises": 0
        }
      },
      {
        "step": 1,
        "values": {
          "head": "&node[0]",
          "next": "&node[1]",
          "value": 1,
          "next.value": 5,
          "rises": 1
        }
      },
      {
        "step": 1,
        "values": {
          "head": "&node[1]",
          "next": "&node[2]",
          "value": 5,
          "next.value": 3,
          "rises": 1
        }
      },
      {
        "step": 1,
        "values": {
          "head": "&node[2]",
          "next": "&node[3]",
          "value": 3,
          "next.value": 4,
          "rises": 2
        }
      },
      {
        "step": 2,
        "values": {
          "return": 2
        }
      }
    ],
    "signature": "int list_rises(const struct log_entry *head)",
    "listHeader": true,
    "validation": {
      "!list-changed": "changedList"
    }
  }
];
