---
name: react-security
description: Defensive review and fixes for React DOM sinks, XSS, CSRF, browser sessions and client trust boundaries. Exclude server authorization implementation and explicit threat models.
---
# react-security
Trace untrusted data into DOM, URLs, storage and request credentials. Identify server enforcement separately. Prefer text nodes and allowed URL schemes.

Use only the requested mode. Consult [decision guide](references/guide.md) for a failure case and verification.
- Explain the relevant invariant with one concrete example. Avoid changing files.
- Implement the smallest compatible change using installed versions and local conventions. Preserve unrelated work.
- Review by tracing an actual path to a failure. Report location, impact, evidence and remedy.
- Measure with a reproducible baseline and controlled comparison. Record versions and limitations.

Use benign markup as text, reject missing or invalid request tokens and check stale sessions after logout. Inspect responses with server owners. Hidden buttons cannot enforce permission. Redact traces.
