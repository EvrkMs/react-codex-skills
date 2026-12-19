# react-security decision guide
## Failure and repair
An HTML preview bypasses text escaping. Only accept rich markup through a maintained context-appropriate sanitizer. Avoid later string interpolation. For cookie writes use framework CSRF validation, scoped Secure HttpOnly cookies and appropriate SameSite. Never expose a secret through bundle env.

## Acceptance
Use benign markup as text, reject missing or invalid request tokens and check stale sessions after logout. Inspect responses with server owners. Hidden buttons cannot enforce permission. Redact traces.
Record observed failures separately from hypothetical risks. If a check cannot run, name the missing prerequisite and do not claim a pass.

## Procedure
Classify each value by destination. Render plain strings as children. Parse navigation URLs against a trusted base and allow only intended schemes and origins. Keep server secrets out of public build variables. For same-origin cookie commands obtain the framework token and send it in the agreed header. Reacquire on identity change. Verify session revocation with a synthetic fixture only. Do not copy tokens into logs.
