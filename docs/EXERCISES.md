# Adding or maintaining an exercise

1. Register a stable ID and level in `dist/catalog.mjs` or the appropriate `dist/lessons/level-*.mjs` module. Add topics, starter code, the allowed function list, and both language variants. Use a function signature for function exercises. Program exercises use command-line arguments and expected stdout.
2. Write both problem statements and their restrictions, progressive hints, and an original worked example. Keep inputs and expected outputs shared across languages. Store original pseudocode and step content with the guide data in `dist/lessons/`.
3. Define distinct edge cases. For programs describe exact output, including the final newline if required. For functions add harness cases that measure the result and any memory contract. Avoid depending on the host machine, clocks, or network.
4. Put a clear reference solution under `tests/solutions/<id>.c`. It belongs outside `dist/`. Verify the test suite and Norm Mode.
5. If the exercise is part of a circuit, check that all members belong to the intended level. Review the bilingual UI, trace and results in the browser.

The v1.0.0 suite locks in 50 exercises and 205 cases. Changes to those totals belong in an explicitly scoped release. Cases are delivered to the browser for practice and can be inspected.
