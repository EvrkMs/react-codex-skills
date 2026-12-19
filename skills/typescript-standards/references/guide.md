# typescript-standards decision guide
## Failure and repair
An asserted JSON DTO silently accepts null. Guard object, field presence and field type before construction. Use satisfies for static constraints, never runtime validation. With exactOptionalPropertyTypes distinguish absent from explicit undefined.

## Acceptance
Check tsc --noEmit in the owning project. Add a negative assignment with @ts-expect-error and a malformed runtime value. Verify every union case via never.
Record observed failures separately from hypothetical risks. If a check cannot run, name the missing prerequisite and do not claim a pass.

## Procedure
For {value?: string}, omit the property when absent. Explicit undefined needs a declared union under exactOptionalPropertyTypes. With noUncheckedIndexedAccess, rows[i] may be absent even after a broad numeric check. Bind it once and guard. For a tagged result switch on status and assign an unhandled case to never. Validate a generated DTO at ingress even when the caller uses a generic.
