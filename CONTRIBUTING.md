# Contributing to C Lab

For a bug, include the exercise, expected behavior, browser, and interface language. Report vulnerabilities through the [security policy](SECURITY.md).

For a change, start from `main` and keep the pull request focused. Preserve the independent project identity, both language versions, stable exercise IDs and existing third-party notices. Use original teaching content or clearly attributed content that you may redistribute. Keep private material and personal data outside the repository.

Follow the [local setup](README.md#run-locally), then run:

```sh
node tests/runner.mjs
node tests/norm.mjs
node tests/safety.mjs
node tests/assets.mjs
python3 scripts/check-release.py
```

When changing an exercise, follow the [authoring guide](docs/EXERCISES.md). For UI changes, include a short description of the flow checked on desktop and at narrow width. Pull-request checks validate the project without publishing it.
