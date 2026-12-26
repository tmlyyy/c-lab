![C Lab. Learn. Code. Test. Repeat.](docs/images/c-lab-banner.svg)

[Notas e validação da v1.0.0](RELEASE.md)

[English](README.md) | **Português (PT-BR)**

# Pratique C no navegador

**[Abrir o C Lab](https://c-lab-tmlyyy.thvics22.workers.dev/) · v1.0.0** Projeto independente da 42. [Privacidade](PRIVACY.md)

O C Lab é uma plataforma educacional independente para tornar o aprendizado de C mais acessível, interativo e intuitivo. Escreva um programa, rode testes de verdade e use os resultados para entender o que ajustar.

## Como tudo começou

O C Lab surgiu de uma necessidade pessoal durante os estudos de C na 42 São Paulo. Evoluiu para um projeto independente de **tmlyyy**, desenvolvido com assistência de ferramentas de IA.

| Exercícios autorais | Casos de teste funcionais | Níveis | Circuitos de desafio | Idiomas |
| :---: | :---: | :---: | :---: | :---: |
| **50** | **205** | **4** | **9** | **2** |

## O que você pode fazer

| Recurso | Como ajuda no aprendizado |
| --- | --- |
| **CodeMirror 6 e compilador no navegador** | Escreva C com destaque de sintaxe e indentação. Compile e execute sem instalar um compilador. |
| **Correção automatizada e comparação** | Confira resultados obtidos e esperados, incluindo diferenças em espaços e quebras de linha. |
| **Terminal com diagnósticos originais** | Leia as mensagens do Clang e do LLD e consulte orientações didáticas para começar a investigar o erro. |
| **Dicas, pseudocódigo e passo a passo** | Revele as dicas no seu ritmo e observe como um algoritmo de referência muda valores, índices e ponteiros. |
| **Circuitos** | Pratique três exercícios relacionados em sequência. |
| **Rascunhos, progresso e idiomas** | Continue no mesmo navegador e origem. Use a interface em português ou inglês, no computador ou celular. |

## Progressão de aprendizado

| Nível | Foco | Exercícios |
| --- | --- | ---: |
| 0 | Fundamentos | 15 |
| 1 | Strings e lógica | 13 |
| 2 | Arrays e ponteiros | 12 |
| 3 | Algoritmos e memória | 10 |

Cada um dos nove circuitos reúne três exercícios do catálogo em uma sequência de prática.

## Modo Norm

Ative o **Modo Norm** no editor para usar a Norminette oficial 3.3.60 em um Worker separado. Compilação, testes e estilo têm resultados independentes. Com o modo ativo, a submissão precisa passar nos testes e na verificação de estilo. O C Lab dispensa o cabeçalho institucional como adaptação educacional.

[Regras e escopo](docs/NORM_MODE.md)

## Arquitetura

O Cloudflare Workers serve os arquivos estáticos. O código digitado vai do editor para os Workers locais e permanece no dispositivo.

```mermaid
flowchart TD
    H["Cloudflare Workers · arquivos estáticos"] --> UI
    subgraph B["Navegador"]
      UI["Interface HTML, CSS e JavaScript"] --- E["Editor CodeMirror 6"]
      UI --- L["Armazenamento local · rascunhos e progresso"]
      E --> C["Worker de compilação"]
      C --> T["Clang e LLD em WebAssembly"]
      T --> R["Executar C e comparar resultados"]
      R --> UI
      E --> N["Worker de estilo · opcional"]
      N --> P["Pyodide e CPython executam a Norminette"]
      P --> UI
    end
```

[LLVM 21.1.4 · Cloudflare Workers](RELEASE.md)

## Tecnologias

| Etapa | Tecnologias |
| --- | --- |
| Interface | HTML5, CSS3, JavaScript, CodeMirror 6 |
| Execução dos exercícios | C11, WebAssembly, Web Workers, Clang, LLD, WASI |
| Verificação de estilo opcional | Norminette oficial, Pyodide, CPython |
| Construção e testes | Node.js, npm, esbuild, Python, GitHub Actions |
| Hospedagem estática | Cloudflare Workers |

## Como usar a plataforma

1. Escolha um exercício no catálogo ou inicie um circuito.
2. Leia o enunciado e tente uma solução no editor.
3. Clique em **Rodar** para conferir o resultado ou em **Submeter** para testar todos os casos.
4. Consulte **Dicas**, **Pseudocódigo** ou **Passo a passo** quando precisar de ajuda.

## Como executar localmente

Instale Python 3, Node.js 22 ou posterior, npm e curl. Na raiz do repositório, rode:

```sh
sh scripts/build.sh
python3 abrir.py
```

O script mostra o endereço local e abre a plataforma no navegador padrão.

## Testes

```sh
node tests/migration.mjs
node tests/runner.mjs
node tests/norm.mjs
node tests/safety.mjs
node tests/assets.mjs
python3 scripts/check-release.py
```

As suítes rodam **205 casos funcionais**, conferem as 50 soluções e os guias nos dois idiomas e verificam a Norminette, os limites de execução e os arquivos publicáveis.

## Segurança e privacidade

O C Lab dispensa cadastro. O navegador guarda rascunhos, progresso e preferências. A aplicação funciona sem analytics, cookies de publicidade ou serviço externo de correção. A hospedagem pode registrar dados técnicos das requisições de arquivos. Confira a [política de segurança](SECURITY.md).

## Limitações conhecidas

- Apagar os dados do site ou abrir outro perfil, navegador ou origem pode afetar o acesso ao progresso salvo.
- A primeira compilação e o primeiro uso do Modo Norm carregam arquivos maiores. Use um navegador com WebAssembly, Web Workers e descompactação gzip.
- Os casos de teste acompanham o site e podem ser inspecionados. O C Lab é um ambiente de aprendizado.
- As demonstrações usam exemplos de referência. Para ver o que seu código faz, use **Rodar** e **Submeter**.

## Como contribuir

Leia o [guia de contribuição](CONTRIBUTING.md) e o [guia para adicionar exercícios](docs/EXERCISES.md).

## Licença e créditos

O código autoral tem [licença MIT](LICENSE). As ferramentas, fontes e componentes incorporados mantêm suas [licenças e atribuições](THIRD_PARTY_NOTICES.md).

## Autoria

Criado por [tmlyyy](https://github.com/tmlyyy), com assistência de ferramentas de IA. O C Lab é um projeto independente.
