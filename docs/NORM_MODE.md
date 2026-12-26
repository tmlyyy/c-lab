# Modo Norm / Norm Mode

## Português brasileiro

O C Lab usa a [Norminette 3.3.60 oficial](https://github.com/42School/norminette/releases/tag/3.3.60) para analisar o arquivo C do editor. A referência escrita é [The Norm 4.1](https://github.com/42School/norminette/blob/3.3.60/pdf/en.norm.tex). O validador roda com CPython e Pyodide em um Web Worker. O pacote vem com a prévia e é carregado quando você ativa o modo. O código digitado permanece no navegador.

A ferramenta verifica 80 colunas com tabulações de quatro colunas, 25 linhas dentro das chaves externas da função, cinco definições por arquivo C, cinco variáveis locais e quatro parâmetros nomeados. Ela também verifica indentação, instruções por linha, chaves, operadores, ponteiros, retorno, nomes e prefixos, posição e alinhamento das declarações, comentários, linhas vazias, construções proibidas e diretivas aplicáveis. A contagem é a da ferramenta oficial, inclusive para linhas em branco e instruções quebradas. A guia visual marca a coluna 80. Os erros do analisador aparecem com o texto técnico original e uma orientação no idioma selecionado.

### Exceções e limites

- O C Lab ignora somente o diagnóstico `INVALID_HEADER` do arquivo do aluno. O cabeçalho institucional da 42 é dispensado.
- A ferramenta aplica as exceções da norma, inclusive para inicializações de variáveis estáticas, constantes e globais, quando permitidas. Funções sem parâmetros usam `void`, e `return ;` é permitido sem um valor de retorno.
- O escopo é o arquivo C editável do exercício. Nos três exercícios de listas, o cabeçalho de apoio é somente leitura. O nome legado `struct log_entry` foi preservado para os rascunhos existentes, embora a convenção de estruturas peça `s_`.
- O Modo Norm não julga se palavras são em inglês, se os nomes são claros, se um comentário é útil ou se uma função tem uma única responsabilidade. Também ficam fora da validação os requisitos de Makefile e as regras específicas de um projeto ou campus.
- Um aviso de estilo é informativo, seguindo a distinção da ferramenta. Com o modo ativo, a submissão precisa passar nos testes funcionais e não pode ter erros de estilo. A aprovação anterior permanece registrada.

## English

C Lab runs [official Norminette 3.3.60](https://github.com/42School/norminette/releases/tag/3.3.60) against the editable C file, using [The Norm 4.1](https://github.com/42School/norminette/blob/3.3.60/pdf/en.norm.tex) as the written reference. CPython runs through Pyodide in a Web Worker. The preview includes this runtime and loads it when you turn on the mode. Your code stays in the browser.

The linter checks 80 columns with four-column tabs, 25 lines inside the outer function braces, five definitions per C file, five local variables and four named parameters. It also checks indentation, statements per line, braces, operators, pointers, returns, names and prefixes, declaration placement and alignment, comments, blank lines, restricted constructs and relevant preprocessor rules. It uses the official linter's counting for blank lines and multiline instructions. The ruler marks column 80. Original diagnostics appear alongside guidance in your selected language.

### Exceptions and limits

- C Lab omits the official tool's `INVALID_HEADER` diagnostic. The institutional 42 header is optional here.
- The tool applies the Norm's exceptions, including initialization of static, const or permitted global variables. Functions without parameters use `void`, and a return without a value can use `return ;`.
- The editable C file is checked. The three linked-list exercises use a read-only support header with the original `struct log_entry` tag, which preserves compatibility with saved drafts. The naming convention requires `s_` for newly defined struct tags.
- Checks do not assess natural English, meaningful names, comment quality or function responsibility. Makefile, campus-specific and project-specific rules are outside the scope.
- Style notices are informational. With the mode on, submission requires passing functional tests and zero style errors. Existing completion records remain available.

### Development checks

`node tests/norm.mjs` verifies the WebAssembly runtime with representative positive, negative and boundary cases, the 50 starters and reference solutions, and the localized guides. Set `NORMINETTE_CLI` to the path of a native 3.3.60 installation to compare the complete diagnostics, including their original text and locations. Run `node tests/runner.mjs` for the C execution suite.
