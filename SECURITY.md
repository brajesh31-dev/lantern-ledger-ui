# Security

## Report privately

Use GitHub's private vulnerability reporting when enabled. If it is unavailable, request a private contact route from the maintainer without revealing the details in a public issue. Include affected revision or archive, the smallest example with sample material, and observed impact. Do not test a website or account without authorization.

## Scope and remediation

Contact Sheet filters and modal detail are interface controls, not access enforcement. An application that serves private collection data must authorize the source requests directly. Treat display strings and image URLs as untrusted and never pass secrets into example records. If a credential leaks, revoke and rotate it with the service that issued it; a repository edit alone cannot revoke it.

Review code, dependency, secret, and malware checks on the exact candidate where configured. Confirm packaged files and integrity independently. Follow [Release verification](docs/RELEASE.md) for a corrective version and [Privacy](docs/PRIVACY.md) for host boundaries.
