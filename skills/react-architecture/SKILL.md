---
name: react-architecture
description: Design React feature boundaries, dependency direction, public imports and cycle checks in a frontend. Exclude C# assembly rules and visual layout.
---
# react-architecture
Map routes to business capabilities. Give each feature one public entry and a composition owner. Keep server topology behind adapters.

Use only the requested mode. Consult [decision guide](references/guide.md) for a failure case and verification.
- Explain the relevant invariant with one concrete example. Avoid changing files.
- Implement the smallest compatible change using installed versions and local conventions. Preserve unrelated work.
- Review by tracing an actual path to a failure. Report location, impact, evidence and remedy.
- Measure with a reproducible baseline and controlled comparison. Record versions and limitations.

Record allowed edges. Reject a deep import and an indirect cycle separately. Confirm the valid graph still builds. Report unsupported dynamic specifiers explicitly.
