# react-architecture decision guide
## Failure and repair
A imports B/private via an alias. Resolve aliases, index files, lazy imports and type edges before evaluating ownership. Move orchestration above both features or expose a narrow operation. Never import an internal barrel from itself.

## Acceptance
Record allowed edges. Reject a deep import and an indirect cycle separately. Confirm the valid graph still builds. Report unsupported dynamic specifiers explicitly.
Record observed failures separately from hypothetical risks. If a check cannot run, name the missing prerequisite and do not claim a pass.

## Procedure
Build a module graph from resolved file identities. Collapse paths to feature owners only after checking entry points. Acyclic files can still produce A→B→A at feature level. Run both traversals. Include barrel re-exports, paths aliases and literal import(). Allow shared UI to depend on tokens, never feature stores. For service extraction change the transport at the adapter and exercise the old public feature API.
