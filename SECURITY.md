# Security Policy

## Supported versions

DevPath is a static, dependency-free site. The currently published content on the
`main` branch is the only supported version.

## Reporting a vulnerability

This project has no server-side code, but if you find a security issue — a
vulnerability, a data exposure in the guides, or a bad practice being taught —
please do **not** open a public issue.

Report it privately by emailing [tanzirul.islam56@gmail.com](mailto:tanzirul.islam56@gmail.com).
You can expect an acknowledgement within 72 hours.

## Safe deployment

The site ships with security headers configured in `netlify.toml`
(`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`). Keep those
intact when changing hosting providers.
