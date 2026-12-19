# react-state-management decision guide
## Failure and repair
A key of just itemId leaks prior identities. Include session generation, tenant, resource, filters and page. Rotate scope before accepting new requests. Cancel stale work, discard old completions, purge persisted and in-memory records and reset drafts.

## Acceptance
Resolve A after B and after logout. Ensure no stale frame, including optimistic rollback, back navigation and another tab. Test switching tenant with the same item ID.
Record observed failures separately from hypothetical risks. If a check cannot run, name the missing prerequisite and do not claim a pass.

## Procedure
Model the sequence sign-in A, request 1, logout, sign-in B, request 2, resolve 2, resolve 1. Capture the generation at dispatch and compare before any cache write or rollback. Reset account-specific component state with a new key. Invalidate list and detail keys after success. On failed writes roll back only the matching revision. For external stores keep snapshots referentially stable until a change.
