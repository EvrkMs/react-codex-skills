---
name: react-accessibility
description: React accessibility implementation and focused WCAG audits for keyboard, focus, names, live regions and assistive technology. Exclude broad visual reviews.
---
# react-accessibility
List reachable controls and reading order. Prefer native elements. Determine the accessible name, description, state and expected keyboard behavior for each.

Use only the requested mode. Consult [decision guide](references/guide.md) for a failure case and verification.
- Explain the relevant invariant with one concrete example. Avoid changing files.
- Implement the smallest compatible change using installed versions and local conventions. Preserve unrelated work.
- Review by tracing an actual path to a failure. Report location, impact, evidence and remedy.
- Measure with a reproducible baseline and controlled comparison. Record versions and limitations.

Walk forward and backward without a mouse. Check zoom, visible focus, contrast and announcements. Report axe findings and manual assistive technology coverage separately.
