---
name: frontend-build
description: Configure frontend bundling, Vite, chunking, assets, source maps, build environment and reproducible browser delivery. Exclude MSBuild and language-only type fixes.
---
# frontend-build
Inspect lockfile, package manager, engine range, base path, target and actual production commands. Run type checking explicitly. Track lazy routes through the emitted manifest.

Use only the requested mode. Consult [decision guide](references/guide.md) for a failure case and verification.
- Explain the relevant invariant with one concrete example. Avoid changing files.
- Implement the smallest compatible change using installed versions and local conventions. Preserve unrelated work.
- Review by tracing an actual path to a failure. Report location, impact, evidence and remedy.
- Measure with a reproducible baseline and controlled comparison. Record versions and limitations.

Build from locked dependencies. Compare raw and compressed initial and deferred assets separately. Smoke-test deep links, stale tabs, missing chunks and rollback under the actual base path.
