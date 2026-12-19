# react-runtime-internals decision guide
## Failure and repair
Two setters need not imply two DOM changes. Compare functional updaters in one task with explicit flushSync boundaries. Context updates can reach memoized children. A transition cannot interrupt synchronous JS already running.

## Acceptance
Capture commit markers separately from render calls. Check production and development before generalizing. Match V8 traces to named functions; distinguish live heap, external backing stores and process RSS.
Record observed failures separately from hypothetical risks. If a check cannot run, name the missing prerequisite and do not claim a pass.

## Procedure
Use a layout effect with a block body to mark commits. Returning performance.mark directly returns an object where React expects cleanup or undefined. Compare two functional state increments in one call with two forced flushes. Log actual DOM separately. For V8, warm a named function, retain a checksum, change one input property at a time and inspect trace-deopt. For buffers measure arrayBuffers alongside heapUsed without adding it to external twice.
