![C Lab. Learn. Code. Test. Repeat.](docs/images/c-lab-banner.svg)

[Release notes and validation](RELEASE.md)

**English** | [Português (PT-BR)](README.pt-BR.md)

# Practice C in your browser

**[Open C Lab](https://c-lab-tmlyyy.thvics22.workers.dev/) · v1.0.0** Independent of 42. [Privacy](PRIVACY.md)

C Lab is an independent learning platform for making C more accessible, interactive, and easier to understand. Write a program, run it against real tests, and use the feedback to decide what to try next.

## How it started

C Lab grew out of a personal need while learning C at 42 São Paulo. It grew into an independent project by **tmlyyy**, developed with assistance from AI tools.

| Original exercises | Functional test cases | Difficulty levels | Challenge circuits | Languages |
| :---: | :---: | :---: | :---: | :---: |
| **50** | **205** | **4** | **9** | **2** |

## What you can do

| Feature | What it helps you learn |
| --- | --- |
| **CodeMirror 6 and an in-browser C compiler** | Edit C with syntax highlighting and familiar indentation. Compile and run without installing a toolchain. |
| **Automated grading and output comparison** | Inspect actual and expected outputs, down to spaces and line breaks. |
| **Terminal with original diagnostics** | Read Clang and LLD output, then use the teaching notes to find a place to start. |
| **Hints, pseudocode, and step-by-step examples** | Reveal hints at your own pace and watch a reference algorithm move through values, indexes, and pointers. |
| **Challenge circuits** | Practice three related exercises in a sequence. |
| **Local drafts, progress, and language settings** | Resume on the same browser and origin. Use the workspace on desktop or mobile, in English or Portuguese. |

## Learning progression

| Level | Focus | Exercises |
| --- | --- | ---: |
| 0 | Fundamentals | 15 |
| 1 | Strings and logic | 13 |
| 2 | Arrays and pointers | 12 |
| 3 | Algorithms and memory | 10 |

Each of the nine circuits groups three existing exercises around related skills. They provide a practice sequence alongside the catalog.

## Norm Mode

Switch on **Norm Mode** in the editor to run official Norminette 3.3.60 in a separate browser worker. Compilation, test results, and style results are independent. With the mode on, a submission needs to pass both functional tests and style checks. C Lab waives the institutional header as an educational adaptation.

[Rules and scope](docs/NORM_MODE.md)

## Architecture

Cloudflare Workers serves the static files. Source text passes from the editor to local browser workers and stays on the device.

```mermaid
flowchart TD
    H["Cloudflare Workers · static assets"] --> UI
    subgraph B["Browser"]
      UI["HTML, CSS and JavaScript interface"] --- E["CodeMirror 6 editor"]
      UI --- L["Local storage · drafts and progress"]
      E --> C["Compiler worker"]
      C --> T["Clang e LLD in WebAssembly"]
      T --> R["Run C and compare results"]
      R --> UI
      E --> N["Optional style worker"]
      N --> P["Pyodide and CPython run Norminette"]
      P --> UI
    end
```

[LLVM 21.1.4 · Cloudflare Workers](RELEASE.md)

## Stack

| Stage | Technologies |
| --- | --- |
| Interface | HTML5, CSS3, JavaScript, CodeMirror 6 |
| Exercise execution | C11, WebAssembly, Web Workers, Clang, LLD, WASI |
| Optional style checking | Official Norminette, Pyodide, CPython |
| Build and tests | Node.js, npm, esbuild, Python, GitHub Actions |
| Static delivery | Cloudflare Workers |

## Use the workspace

1. Choose an exercise from the catalog or start a circuit.
2. Read the statement and try a solution in the editor.
3. Use **Run** to inspect results or **Submit** to check every case.
4. Open **Hints**, **Pseudocode**, or **Step by step** when you want help.

## Run locally

Install Python 3, Node.js 22 or later, npm, and curl. From the repository root, run:

```sh
sh scripts/build.sh
python3 abrir.py
```

The launcher prints a local address and opens it in your default browser.

## Tests

```sh
node tests/migration.mjs
node tests/runner.mjs
node tests/norm.mjs
node tests/safety.mjs
node tests/assets.mjs
python3 scripts/check-release.py
```

The suites run **205 functional cases**, validate all 50 reference solutions and bilingual guides, exercise Norminette, and check the runner limits and publishable assets.

## Security and privacy

C Lab requires no account. It stores drafts, progress and preferences in local storage. The site code includes no analytics, advertising cookies, or external grading endpoint. Hosting can record technical request data for serving the assets. See the [security policy](SECURITY.md).

## Known limitations

- Clearing site data or opening a different browser profile or origin can remove access to saved progress.
- The first compilation and first use of Norm Mode each fetch runtime files. Use a browser with WebAssembly, Web Workers, and gzip decompression support.
- Test cases come with the app and can be inspected. C Lab is a learning environment.
- Visual walkthroughs demonstrate reference logic. **Run** and **Submit** show what the code in the editor actually does.

## Contributing

See the [contribution guide](CONTRIBUTING.md) and [exercise authoring guide](docs/EXERCISES.md).

## License and credits

The original C Lab code uses the [MIT License](LICENSE). Compiler, editor, style checker, runtime, and font notices are in [Third-party notices](THIRD_PARTY_NOTICES.md).

## Authorship

Created by [tmlyyy](https://github.com/tmlyyy), with assistance from AI tools. C Lab is an independent project.
