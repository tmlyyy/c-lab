# C Lab v1.0.0

## Português

Candidata para validação privada. Os 50 exercícios, 205 casos, nove circuitos, traduções e guias foram mantidos. A página Sobre aponta para o novo repositório. Rascunhos e progresso ficam na origem anterior. O navegador mantém esses dados separados quando muda o domínio.

O Worker prepara o YoWASP Clang/LLD 21.1.4-3. O build confere SHA-512 do npm, ajusta a memória linear principal para 128 MiB e gera limites e hashes SHA-256 para os recursos gzip. O compilador verifica o protótipo, inspeciona chamadas no IR e usa esse IR na linkedição. O programa recebe apenas operações WASI Preview 1 permitidas. Os limites são 64 KiB de fonte, 16 MiB de memória do programa, 16 KiB de saída, 60 s de carga, 22 s para compilar e 2,4 s por caso. O limite de memória linear não cobre o processo do navegador.

Os 205 casos passaram em GCC nativo. A validação integrada ainda depende do pacote npm, dos testes do Worker, dos 34 testes Norm, dos três navegadores e da CI. A conferência de redistribuição está aberta em [avisos](THIRD_PARTY_NOTICES.md). Não publicar esta candidata.

## English

Private validation candidate. All 50 exercises, 205 cases, nine circuits, translations and guides are retained. The About link points to the new repository. Browser storage is origin-specific. A new domain starts with separate drafts and progress.

The compiler worker uses a pinned YoWASP 21.1.4-3 build recipe, bounded gzip reads and SHA-256 verification. Clang checks the signature before emitting IR. The linker consumes the inspected IR. The guest receives a restricted WASI Preview 1 interface and a 16 MiB memory ceiling. LLVM's 128 MiB linear memory limit excludes browser overhead.

The native GCC reference run passed 205 cases. Full LLVM worker testing, 34 Norm fixtures, browser compatibility, CI and [redistribution review](THIRD_PARTY_NOTICES.md) remain open. This candidate is not approved for release.

## Cloudflare Pages

After approval only / Somente após aprovação

| Setting / Campo | Value / Valor |
| --- | --- |
| GitHub | tmlyyy/c-lab |
| Production branch / Produção | main |
| Project / Projeto | c-lab-tmlyyy (subject to availability / sujeito à disponibilidade) |
| Build | sh scripts/build.sh |
| Output / Saída | dist |
| Node | 22 |

Use Git integration from the first deployment. Restrict access to this repository. Disable preview deployments for unapproved branches. Verify HTTPS, CSP for the page and both workers, MIME, cache, gzip integrity and a real C run after launch.

Escolha a integração Git desde o primeiro deploy. Restrinja o acesso a este repositório e desative prévias de branches sem aprovação. Após o lançamento, confira HTTPS, CSP da página e dos dois Workers, MIME, cache, integridade dos arquivos gzip e execução real de C.

Direct Upload is an alternative project mode. O ZIP alternativo só deve ser gerado após aprovação das licenças e testes, com python3 scripts/package-pages.py. [Limits / Limites](https://developers.cloudflare.com/pages/platform/limits/) · [Git](https://developers.cloudflare.com/pages/get-started/git-integration/)
