---
name: react-design-system
description: Build React component libraries, reusable primitive APIs, variants, tokens and themes. Exclude visual art direction and dedicated accessibility audits.
---
# react-design-system
Inventory existing primitives and semantic tokens. Define supported combinations and native passthrough props before implementation. Preserve composition, ref and event semantics.

Use only the requested mode. Consult [decision guide](references/guide.md) for a failure case and verification.
- Explain the relevant invariant with one concrete example. Avoid changing files.
- Implement the smallest compatible change using installed versions and local conventions. Preserve unrelated work.
- Review by tracing an actual path to a failure. Report location, impact, evidence and remedy.
- Measure with a reproducible baseline and controlled comparison. Record versions and limitations.

Render theme and variant matrices. Check computed styles, long labels, high contrast, focus and disabled actions. Flag public prop changes and provide migration examples.
