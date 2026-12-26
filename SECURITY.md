# Security policy

[Current candidate findings and compiler comparison](RELEASE.md)

## Supported version

Security review and fixes target the latest stable 1.x release. Development snapshots may differ from the supported build.

## Report privately

Open the repository's **Security → Advisories → Report a vulnerability** if the private reporting option is enabled. If it is unavailable, contact the maintainer privately before sending details. Include the version, browser, affected component, impact, and the smallest safe description of the issue. Remove credentials, personal code and personal data from attachments. Use public issues for ordinary bugs.

## Scope and boundaries

The app is a static C learning environment. The C compiler and the optional style checker run in separate browser Workers. C programs run as WebAssembly and receive only explicitly implemented WASI functions. The compiler's filesystem is virtual and in memory. The guest has no host filesystem mounts, network or browser APIs through that interface. The program has a 16 MiB memory cap and a shared 16 KiB output cap across its channels. Code and messages are size limited. Workers can be terminated for timeouts. The browser, compiler and runtime remain part of the trust boundary.

The evaluator includes exercise cases and the code needed to grade them. Treat both as inspectable. The return-value harness shares the student's WebAssembly instance, so its result is a teaching aid and cannot provide examination integrity against a deliberately adversarial submission.

## Data

No account is required. The site serves its own runtime assets, with no student-code upload, analytics or advertising cookies in the app. Drafts, progress, language and style preferences are stored in the browser per origin. Clearing site data can remove them. The hosting provider can still process technical request data while serving files.

## Dependencies and deployment

Build-time dependencies are tracked in the npm lockfile. The build verifies the incoming toolchain and Norm packages by SHA-512 or SHA-256, and provenance and licenses are in [Third-party notices](THIRD_PARTY_NOTICES.md). The document CSP restricts scripts, workers, network connections and assets. It allows inline styles for CodeMirror and programmatically generated sizing and indentation. A document CSP delivered through HTML does not become a response-header policy for Worker scripts. GitHub Pages does not provide per-site response-header configuration for worker-level CSP or `frame-ancestors`.

See [Architecture and verification](RELEASE.md) for limits, coverage and maintenance notes.

## Candidate status

There is no published stable version yet. Report against a precise commit and avoid posting personal data in issues. Treat compiler availability and provenance as release gates. See [current verification](RELEASE.md), [data retention](PRIVACY.md) and [hosting controls](RELEASE.md). Use a separate origin without privileged sessions. Do not use results for supervised grading.
