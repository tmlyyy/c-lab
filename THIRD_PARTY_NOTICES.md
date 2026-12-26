# Créditos e licenças / Third-party notices

A licença MIT em [LICENSE](LICENSE) se aplica ao código autoral do C Lab. O editor, o compilador, os arquivos de apoio e as fontes mantêm as licenças e atribuições dos seus projetos de origem.

The MIT license in [LICENSE](LICENSE) applies to the original C Lab code. The editor, compiler, supporting files, and fonts retain their upstream licenses and notices.

| Componente / Component | Uso, origem e avisos / Purpose, source, and notices |
| --- | --- |
| CodeMirror 6, Lezer e dependências / dependencies | Editor de C no navegador. As versões estão no [lockfile](https://github.com/tmlyyy/c-lab/blob/main/editor/package-lock.json). O [aviso do editor](dist/vendor/c-editor-LICENSES.txt) cobre os 15 pacotes de execução do bundle. O esbuild é uma dependência MIT de build. |
| YoWASP Clang/LLD 21.1.4 | [Apache 2.0](dist/vendor/llvm-notices/yowasp-LICENSE.txt) · [LLVM](dist/vendor/llvm-notices/llvm-LICENSE.txt) · [wasi-libc](dist/vendor/llvm-notices/wasi-libc-LICENSE.txt). Consulte os avisos por componente abaixo. See individual notices below. |
| DM Sans e JetBrains Mono | Arquivos oficiais TTF do catálogo Google Fonts na revisão fixa `5026800714d07231937d92eb4cceabf06e05d74e193`. [Origem DM Sans](https://github.com/google/fonts/tree/5026800714d07231937d92eb4cceabf06e05d74e193/ofl/dmsans) · [DM Sans OFL](dist/vendor/dm-sans-OFL.txt) · [Origem JetBrains Mono](https://github.com/google/fonts/tree/5026800714d07231937d92eb4cceabf06e05d74e193/ofl/jetbrainsmono) · [JetBrains Mono OFL](dist/vendor/jetbrains-mono-OFL.txt). |
| Norminette 3.3.60 | Validador oficial da 42 usado sem alterações no Modo Norm. O C Lab dispensa o cabeçalho institucional na apresentação e no resultado de estilo. [Código-fonte](https://github.com/42School/norminette/tree/3.3.60) · [Distribuição PyPI](https://pypi.org/project/norminette/3.3.60/) · [MIT](dist/vendor/norm-notices/Norminette-LICENSE). |
| Pyodide 0.27.7 e CPython 3.12.7 | Runtime WebAssembly carregado localmente sob demanda. A distribuição do runtime está fixada por SHA-256. [Código-fonte Pyodide, patches e instruções de build](https://github.com/pyodide/pyodide/tree/0.27.7) · [MPL 2.0](dist/vendor/norm-notices/pyodide-LICENSE) · [CPython 3.12.7](https://github.com/python/cpython/tree/v3.12.7) · [Licença e avisos CPython](dist/vendor/norm-notices/CPython-LICENSE). |
| Bibliotecas do runtime Norm / Norm runtime libraries | [Emscripten](dist/vendor/norm-notices/Emscripten-LICENSE) · [LLVM](dist/vendor/norm-notices/LLVM-LICENSE) · [musl](dist/vendor/norm-notices/musl-COPYRIGHT) · [libffi](dist/vendor/norm-notices/libffi-LICENSE) · [zlib](dist/vendor/norm-notices/zlib-LICENSE) · [bzip2](dist/vendor/norm-notices/bzip2-LICENSE) · [Expat](dist/vendor/norm-notices/Expat-COPYING) · [mpdecimal](dist/vendor/norm-notices/mpdecimal-COPYRIGHT) · [MiniLZ4](dist/vendor/norm-notices/MiniLZ4-LICENSE). |
| Exercícios / Exercises | 50 exercícios independentes do C Lab. Independent C Lab curriculum. |

### Código-fonte do runtime Norm / Norm runtime source

O arquivo `scripts/setup-norm.py` obtém o pacote oficial [Pyodide 0.27.7 no npm](https://www.npmjs.com/package/pyodide/v/0.27.7) e o wheel [Norminette 3.3.60 no PyPI](https://pypi.org/project/norminette/3.3.60/#files). O script verifica o SHA-256 dos dois pacotes e extrai os arquivos de execução sem alterações. O código-fonte correspondente do Pyodide e os patches do CPython estão disponíveis gratuitamente na [tag 0.27.7](https://github.com/pyodide/pyodide/tree/0.27.7). Consulte [cpython/Makefile](https://github.com/pyodide/pyodide/blob/0.27.7/cpython/Makefile) para as revisões e opções de compilação.

The setup script checks the SHA-256 of both upstream packages and extracts the runtime assets unchanged. Pyodide's corresponding source and CPython patches are available from the exact release tag above. The separately packaged Norminette source is available from the tagged source repository and PyPI.

SHA-256 dos arquivos tipográficos / Font file SHA-256

- `dm-sans.ttf` — `8cd08d97e89c24d0aa92edd2f0f4c8ee6195eee9b7c9f154865a58b02f0c1c0d`
- `jetbrains-mono.ttf` — `48715a42ec242c21e9f02692891e147d022299a52e48d5e413e1a942193ffeda`



## Redistribuição / Redistribution • v1.0.0

Retain the linked files in source and binary distributions. MIT covers the project's own work only. These separately licensed components can accompany MIT code if their conditions are met. This inventory does not grant rights to unverified material.

- **Editor.** The 15 runtime MIT notices include the CodeMirror and Lezer modules, find-cluster-break, crelt, style-mod and w3c-keyname. Preserve copyright and permission text. esbuild and its platform binary are MIT build tools excluded from dist.
- **Fonts.** Retain each SIL OFL 1.1 text and copyright. Do not sell fonts by themselves. Respect reserved font names on modification.
- **Style.** Keep Norminette MIT and PSF, Emscripten, LLVM, musl, libffi, Expat, zlib, bzip2, mpdecimal and MiniLZ4 terms. For Pyodide executable redistribution, provide recipients with corresponding MPL-covered source at the tagged source link above, including any future changes to covered files, and keep the MPL notice. Verify ongoing source access or mirror the exact sources before distribution. Separate application files retain MIT. See [MPL 2.0 §3](https://www.mozilla.org/en-US/MPL/2.0/).

Mantenha estes avisos e os textos das licenças junto aos arquivos distribuídos. Os links abaixo identificam as fontes correspondentes.

### Source and redistribution evidence updated in December 2026

| Shipped component | Evidence and conditions |
| --- | --- |
| Pyodide and hiwire | Recipients can download the [corresponding Pyodide source tarball](https://codeload.github.com/pyodide/pyodide/tar.gz/8250fdc3dc7bfd587fd8f4cc267e173095c58445) and [hiwire source tarball](https://codeload.github.com/hoodmane/hiwire/tar.gz/6a1e67280a15d929ebeceee54a6358c9c8d5f697). Both use MPL 2.0. The Pyodide release build pins hiwire and its CPython patches in [cpython/Makefile](https://github.com/pyodide/pyodide/blob/8250fdc3dc7bfd587fd8f4cc267e173095c58445/cpython/Makefile). C Lab installs these third-party binaries unmodified. Retain both MPL texts, this source offer and the additional [CPython notices](dist/vendor/norm-notices/CPython-third-party.txt). The in-app About page links this notice. |

## YoWASP Clang 21.1.4-3 • Compilador e runtime / Compiler and runtime

O campo ISC do pacote npm diverge do README e do arquivo de licença Apache 2.0 do projeto Clang. Preservamos os dois avisos. Não presumimos que sejam licenças alternativas nem que uma delas cubra todos os componentes. O C Lab alterou o carregador JavaScript e o limite de memória do módulo principal, como descrito abaixo.

The following notices accompany the browser toolchain. Package metadata does not replace individual component terms.

- **YoWASP Clang/LLD.** The [npm template](https://github.com/YoWASP/clang/blob/6fefe88ec369f5bc5e2aa12760faa7b2cb47551d/npmjs/package-in.json) declares ISC. The [package README](https://github.com/YoWASP/clang/blob/6fefe88ec369f5bc5e2aa12760faa7b2cb47551d/npmjs/README.md) and [repository license](https://github.com/YoWASP/clang/blob/6fefe88ec369f5bc5e2aa12760faa7b2cb47551d/LICENSE.txt) specify [Apache 2.0](dist/vendor/llvm-notices/yowasp-LICENSE.txt). We retain the Apache text and the [ISC notice from the same author](dist/vendor/llvm-notices/runtime-ISC.txt). This does not establish dual licensing. [Package notices](dist/vendor/toolchain-21/NOTICES.txt).
- **JavaScript.** [YoWASP runtime 11.0.67](https://github.com/YoWASP/runtime-js) • [ISC copyright and permission](dist/vendor/llvm-notices/runtime-ISC.txt). [nanotar](https://github.com/unjs/nanotar) • [MIT](dist/vendor/llvm-notices/nanotar-MIT.txt).
- **WebAssembly components.** [Jco 1.15.1](https://github.com/bytecodealliance/jco/tree/jco-v1.15.1) and the [WASI Preview 1 adapter project](https://github.com/bytecodealliance/wasmtime/tree/main/crates/wasi-preview1-component-adapter) • [Apache 2.0 with LLVM exception](dist/vendor/llvm-notices/jco-wasmtime-LICENSE.txt).
- **LLVM.** [Toolchain sources](https://github.com/YoWASP/llvm-project/tree/c37f6c36d202f1454181a98a68fda9fb44b45671) built using [WASI SDK 27](https://github.com/WebAssembly/wasi-sdk/tree/wasi-sdk-27). [LLVM](dist/vendor/llvm-notices/llvm-LICENSE.txt), [Clang](dist/vendor/llvm-notices/clang-LICENSE.txt), [LLD](dist/vendor/llvm-notices/lld-LICENSE.txt), [compiler-rt](dist/vendor/llvm-notices/compiler-rt-LICENSE.txt), [libc++](dist/vendor/llvm-notices/libcxx-LICENSE.txt), [libc++abi](dist/vendor/llvm-notices/libcxxabi-LICENSE.txt), [libunwind](dist/vendor/llvm-notices/libunwind-LICENSE.txt).
- **[wasi-libc](https://github.com/WebAssembly/wasi-libc/tree/93bd1f6048b163ca9b12336a4758a6f5c11c908c).** [Overview](dist/vendor/llvm-notices/wasi-libc-LICENSE.txt), [Apache with LLVM exceptions](dist/vendor/llvm-notices/wasi-LICENSE-APACHE-LLVM.txt), [Apache](dist/vendor/llvm-notices/wasi-LICENSE-APACHE.txt), [MIT](dist/vendor/llvm-notices/wasi-LICENSE-MIT.txt), [musl](dist/vendor/llvm-notices/musl-LICENSE.txt), [cloudlibc](dist/vendor/llvm-notices/cloudlibc-LICENSE.txt), [musl-fts](dist/vendor/llvm-notices/wasi-COPYING.txt), [allocators](dist/vendor/llvm-notices/allocators.txt).

**Alterações / Changes by C Lab.** In toolchain-21/bundle.mjs, C Lab routes resource requests through a size-limited loader with SHA-256 verification and selects the browser path. In toolchain-21/llvm.core.wasm.gz, C Lab caps the main module's linear memory at 2048 pages (128 MiB). C Lab gzip-compresses the modules and resource archive for delivery.
