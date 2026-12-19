# Contributing

For code contributions, [browse the starter issues](https://github.com/homeauraconstruction/civilcalc-india/labels/good%20first%20issue). Reproduce the behaviour first and include the smallest useful test. A review note from the examples page is supporting context only. Include your own working for engineering changes.

**No coding required.** [Pick a hand check](docs/review.md) or suggest a correction to one Hindi label in [issue 3](https://github.com/homeauraconstruction/civilcalc-india/issues/3). A short explanation of the words used on site is enough. Only use synthetic inputs.

For a first code contribution, each worked example lives in [src/examples.ts](src/examples.ts). The shared engine produces the app result. Keep the expected value and the displayed hand calculation independent of the engine. Add tests for new assumptions and label changes.

Start with the [local setup](README.md#development). Choose a small issue or describe a reproducible problem. Include units, steps, expected and actual output, browser and any assumptions. Use synthetic examples without client or site identifiers.

For calculation changes, supply a hand-worked example, rationale for each coefficient, a source where relevant and a boundary case. Keep formulas, notes and tests aligned. Do not reproduce restricted standards. Explain where the model stops applying.

Run `pnpm test`, `pnpm build` and `pnpm e2e`. Review both themes and phone widths. Include intentional screenshot changes only. Explain any new dependency, network access, storage change or use of AI assistance in your pull request. Contributors should review their own changes before requesting review. Contributions are accepted under the MIT licence.
