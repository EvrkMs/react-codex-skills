---
name: react-state-management
description: Choose React state ownership, external stores, query cache keys, invalidation and isolation on account or tenant changes. Exclude transport details.
---
# react-state-management
Classify URL, draft, derived and server state. Keep one owner. Derive during render, use reducers for coupled events and a query cache for shared remote lifetimes.

Use only the requested mode. Consult [decision guide](references/guide.md) for a failure case and verification.
- Explain the relevant invariant with one concrete example. Avoid changing files.
- Implement the smallest compatible change using installed versions and local conventions. Preserve unrelated work.
- Review by tracing an actual path to a failure. Report location, impact, evidence and remedy.
- Measure with a reproducible baseline and controlled comparison. Record versions and limitations.

Resolve A after B and after logout. Ensure no stale frame, including optimistic rollback, back navigation and another tab. Test switching tenant with the same item ID.
