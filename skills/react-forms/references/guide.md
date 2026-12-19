# react-forms decision guide
## Failure and repair
An old async validation overwrites a corrected value. Bind each result to revision and stable field ID. Ignore stale results. Preserve drafts on recoverable errors, link descriptions and focus the first invalid field.

## Acceptance
Test whitespace, paste, composition, double submission, reorder and server rejection. Verify pending clears, errors are announced and a successful retry resets only the intended draft.
Record observed failures separately from hypothetical risks. If a check cannot run, name the missing prerequisite and do not claim a pass.

## Procedure
Keep the raw string while typing numeric or locale-specific values. Parse at the boundary, distinguish missing from zero and report errors without overwriting user text. Model idle, validating, submitting, rejected and succeeded. Record submitted revision and stable field IDs. Reconcile results only for that revision. If delivery is unknown, consult the operation status before resubmitting a non-idempotent command.
