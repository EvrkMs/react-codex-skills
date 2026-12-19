---
name: react-api-integration
description: Implement React HTTP clients for ASP.NET Core, OpenAPI DTOs, cancellation, Problem Details and contract drift. Exclude server endpoint design and cache ownership.
---
# react-api-integration
Locate the authoritative spec and existing transport. Generate types reproducibly. Validate response status, content type and body at runtime before returning domain values.

Use only the requested mode. Consult [decision guide](references/guide.md) for a failure case and verification.
- Explain the relevant invariant with one concrete example. Avoid changing files.
- Implement the smallest compatible change using installed versions and local conventions. Preserve unrelated work.
- Review by tracing an actual path to a failure. Report location, impact, evidence and remedy.
- Measure with a reproducible baseline and controlled comparison. Record versions and limitations.

Compare generated output against the contract. Exercise actual success, invalid body, cancellation and authorization errors. Never retry a write solely because the client aborted.
