---
name: react-performance
description: Measure and improve React interaction latency, render frequency, browser memory, virtualization and Core Web Vitals. Exclude pure mechanism explanations and build tooling.
---
# react-performance
Fix data size, browser, device and interaction. Separate network, JS, React commits, layout and paint. Record production traces and compare one change at a time.

Use only the requested mode. Consult [decision guide](references/guide.md) for a failure case and verification.
- Explain the relevant invariant with one concrete example. Avoid changing files.
- Implement the smallest compatible change using installed versions and local conventions. Preserve unrelated work.
- Review by tracing an actual path to a failure. Report location, impact, evidence and remedy.
- Measure with a reproducible baseline and controlled comparison. Record versions and limitations.

Report sample count, spread and raw units. Check stale closures, keyboard reachability and memory after unmount. Separate lab measurements from field percentiles. Use a profiling build for React Profiler timings.
