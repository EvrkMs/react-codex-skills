# react-api-integration decision guide
## Failure and repair
A 204 has no JSON. Branch on status before decoding. Map validation paths without exposing internal detail. Distinguish auth failures, forbidden access, abort, network failure and malformed success. Propagate AbortSignal and guard late completions.

## Acceptance
Compare generated output against the contract. Exercise actual success, invalid body, cancellation and authorization errors. Never retry a write solely because the client aborted.
Record observed failures separately from hypothetical risks. If a check cannot run, name the missing prerequisite and do not claim a pass.

## Procedure
Build a response matrix. 200 requires the expected media type and shape. 204 returns an explicit empty result. 400 or 422 may include field errors. 401 may initiate one session recovery, 403 must not loop. Treat 409 as a domain conflict per contract. Preserve opaque trace IDs only. For cancellation propagate the caller signal through decoding and suppress stale writes. Diff regenerated types in CI and test provider responses separately.
