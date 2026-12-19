# frontend-build decision guide
## Failure and repair
A public env prefix exposes a secret. Keep credentials server-side. Preserve old hashed chunks during rollout and revalidate the HTML shell. Keep private maps out of public assets.

## Acceptance
Build from locked dependencies. Compare raw and compressed initial and deferred assets separately. Smoke-test deep links, stale tabs, missing chunks and rollback under the actual base path.
Record observed failures separately from hypothetical risks. If a check cannot run, name the missing prerequisite and do not claim a pass.

## Procedure
Start with a clean locked install and capture Node, package manager, bundler mode and target. Type-check separately from transpilation. Inspect the network waterfall from HTML to initial JS, styles and lazy route. Record raw bytes and one defined compression method. Load the previous shell against the new deployment. Handle missing chunks with bounded recovery, preserve unsaved input and avoid reload loops.
