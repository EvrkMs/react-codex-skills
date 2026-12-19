---
name: react-runtime-internals
description: Explain or isolate React Fiber, Scheduler, batching, transitions, effects, Compiler lowering and JS engine event loop, JIT or GC mechanisms in web workloads. Exclude product performance tuning.
---
# react-runtime-internals
Identify engine, React release, root API, build mode, StrictMode and Compiler. Separate public guarantees from source observations. Trace scheduling, render attempts, commit and effect cleanup independently.

Use only the requested mode. Consult [decision guide](references/guide.md) for a failure case and verification.
- Explain the relevant invariant with one concrete example. Avoid changing files.
- Implement the smallest compatible change using installed versions and local conventions. Preserve unrelated work.
- Review by tracing an actual path to a failure. Report location, impact, evidence and remedy.
- Measure with a reproducible baseline and controlled comparison. Record versions and limitations.

Capture commit markers separately from render calls. Check production and development before generalizing. Match V8 traces to named functions; distinguish live heap, external backing stores and process RSS.
