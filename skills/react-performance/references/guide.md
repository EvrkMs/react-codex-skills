# react-performance decision guide
## Failure and repair
memo cannot shield a context consumer from changed values. Narrow subscriptions first. For large lists compare a real scrolling window with overscan, stable keys, focus retention and variable heights. For leaks inspect retaining paths after repeated mount and cleanup.

## Acceptance
Report sample count, spread and raw units. Check stale closures, keyboard reachability and memory after unmount. Separate lab measurements from field percentiles. Use a profiling build for React Profiler timings.
Record observed failures separately from hypothetical risks. If a check cannot run, name the missing prerequisite and do not claim a pass.

## Procedure
Measure the same recorded interaction with the same data. Inspect the event handler, React commit count, forced layouts and long tasks separately. A smaller DOM benchmark with 50 vs 5000 rows measures mount cost only. For a real virtualizer scroll in both directions, resize rows, tab offscreen and back. For retained memory compare post-GC baselines with the same live UI and inspect dominators. Report LCP in ms, CLS unitless and INP in ms.
