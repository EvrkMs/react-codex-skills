---
name: typescript-standards
description: TypeScript type design, narrowing, strictness, generics and safe unknown boundaries. Exclude bundler configuration and HTTP protocol design.
---
# typescript-standards
Inspect the actual tsconfig chain and runtime target. Start unknown, validate at ingress and discriminate states by a literal tag.

Use only the requested mode. Consult [decision guide](references/guide.md) for a failure case and verification.
- Explain the relevant invariant with one concrete example. Avoid changing files.
- Implement the smallest compatible change using installed versions and local conventions. Preserve unrelated work.
- Review by tracing an actual path to a failure. Report location, impact, evidence and remedy.
- Measure with a reproducible baseline and controlled comparison. Record versions and limitations.

Check tsc --noEmit in the owning project. Add a negative assignment with @ts-expect-error and a malformed runtime value. Verify every union case via never.
