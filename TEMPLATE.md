# Prepare an independent starter

A source copy, an independent component package, and a verified repository template serve different purposes. This guide does not imply that a final template is already published.

## Adapt the starter

Rename the project, owner and registry scope, canonical routes, public image metadata, and workflow targets. Preserve applicable license and notice text on retained files. Give the new components their own meaningful examples and imagery rather than inheriting unrelated lantern studies.

## Verify the independent copy

Run the source tests and doc-link checks, then serve a staged build over loopback. Confirm that filters, details, and routes point to your own test environment. Check declared package and template contents independently and make sure no private endpoints or credentials were copied. Once all relevant gates have passed, verify a fresh copy of the intended template rather than assuming a gallery deploy sets it up. See [Release verification](docs/RELEASE.md).
