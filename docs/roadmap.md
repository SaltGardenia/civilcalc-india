# Roadmap and contributor plan

## Why a field calculator?

[Blueprints](https://github.com/Blueprints-org/blueprints) provides reusable civil engineering calculations in Python. [QuantityTakeoff-Python](https://github.com/datadrivenconstruction/QuantityTakeoff-Python) groups quantities from model exports. [IFC to priced BOQ](https://github.com/hamzaabduljabbar/autoconst-claude-boq-from-ifc) covers model-based pricing with a rate library.

The gap to investigate is estimation during a site visit where the user has a phone, tape measurements, a local quotation and an unreliable connection. Those project descriptions do not establish a comparable offline, manual workflow combining Indian pricing, a visible calculation basis and bar marks. This is a hypothesis to test with estimators. No adoption is implied.

## Priorities

1. **Calculation review** — [#4](https://github.com/pky916575-afk/civilcalc-india/issues/4). Compare against hand estimates from independent practitioners. Publish synthetic cases, explain discrepancies and address serious errors before promoting the tool.
2. **Portable projects** — [#1](https://github.com/pky916575-afk/civilcalc-india/issues/1). Test export and restore on a second device and ensure a failed restore leaves existing work intact.
3. **Detailing inputs** — [#2](https://github.com/pky916575-afk/civilcalc-india/issues/2). Add mixed radii only with a reproducible example and input review.
4. **Language access** — [#3](https://github.com/pky916575-afk/civilcalc-india/issues/3). Translate one full workflow first and review it with site staff before expanding.

## Recruiting useful feedback

- Invite a quantity surveyor, a site engineer and a structural engineering student to try the same anonymised slab example independently. Ask each to record assumptions, time spent, confusing labels and differences from their own calculation.
- With permission, share a short worked example in a relevant college or professional group. Link directly to the live app and the review issue. Ask for corrections and reproducible examples.
- Offer a first contribution that can be checked by hand, such as a conversion boundary case. Review submissions with explicit reasoning. Credit people who actually contributed, with consent.
- Revisit issues regularly. Label confirmed discrepancies, publish fixes with tests and explain any change to existing estimates in the changelog. Keep a public record of genuine reviews, releases and issue resolutions.
- Track only observed signals such as independently reproduced examples, accepted patches and voluntarily reported use. Separate synthetic tests from actual use. Do not count automated site checks as users or collect private site records.
