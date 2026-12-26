# C Lab v1.0.0

[Abrir o C Lab / Open C Lab](https://c-lab-tmlyyy.thvics22.workers.dev/) · [GitHub Release](https://github.com/tmlyyy/c-lab/releases/tag/v1.0.0)

## Português

A primeira versão reúne 50 exercícios autorais, quatro níveis, nove circuitos e guias em português e inglês. O código é compilado e executado no navegador. Rascunhos e progresso ficam salvos no navegador e no domínio em que você estudou.

O Worker prepara o YoWASP Clang/LLD 21.1.4-3. O build confere SHA-512 do npm, ajusta a memória linear principal para 128 MiB e gera limites e hashes SHA-256 para os recursos gzip. O compilador verifica o protótipo, inspeciona chamadas no IR e usa esse IR na linkedição. O programa recebe apenas operações WASI Preview 1 permitidas. Os limites são 64 KiB de fonte, 16 MiB de memória do programa, 16 KiB de saída, 60 s de carga, 22 s para compilar e 2,4 s por caso. O limite de memória linear não cobre o processo do navegador.

A validação no commit `f4a2973` passou nos 205 casos com LLVM 21, 34 testes do Modo Norm e 50 guias, além das verificações em Chromium, Firefox e WebKit. As revisões seguintes atualizaram a documentação, os [avisos de terceiros](THIRD_PARTY_NOTICES.md) e o manifesto de distribuição.

## English

The first release includes 50 original exercises, four levels, nine challenge circuits and guides in Portuguese and English. Code compiles and runs in your browser. Drafts and progress are specific to your browser and site origin.

The compiler worker uses a pinned YoWASP 21.1.4-3 build recipe, bounded gzip reads and SHA-256 verification. Clang checks the signature before emitting IR. The linker consumes the inspected IR. The guest receives a restricted WASI Preview 1 interface and a 16 MiB memory ceiling. LLVM's 128 MiB linear memory limit excludes browser overhead.

Validation at `f4a2973` passed all 205 LLVM 21 cases, 34 Norm fixtures, 50 guides and browser checks in Chromium, Firefox and WebKit. Later revisions updated documentation, [third-party notices](THIRD_PARTY_NOTICES.md) and the distribution manifest.

## Cloudflare Workers

Build with `sh scripts/build.sh` using Node.js 22. Serve the static assets in `dist`. See [security](SECURITY.md) and [privacy](PRIVACY.md).
