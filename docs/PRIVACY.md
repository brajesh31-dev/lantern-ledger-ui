# Privacy and data boundaries

## Contents

- [Separate collection state from user data](#separate-collection-state-from-user-data)
- [Review host decisions](#review-host-decisions)
- [Report with safe sample data](#report-with-safe-sample-data)

## Separate collection state from user data

A category filter and an opened lantern detail represent local visitor interaction. They do not identify a visitor, grant access, authenticate a collection record, or certify that a person inspected an object. Static resources still make ordinary requests to the server that delivers a site. Don't infer production request behavior from a local preview.

## Review host decisions

| If an integration adds… | The integration must explain or enforce… |
| --- | --- |
| Persistence | Whether and where browsing preferences are saved, how they can be cleared, and whether they are synchronized |
| Remote images | The origin receiving requests and permission to show the material |
| Private collection data | Access enforcement at the actual data and image source, not just category controls in a browser |
| Telemetry | What is collected and retained, why it is necessary, and what visitor choice is available |
| Side effects from a UI event | Independent validation and authorization; an event is not authority |

Use original samples or data that can be disclosed in public. Do not place private locations, accession records, customer details, credentials, or restricted artwork in the bundled demo.

## Report with safe sample data

Reproduce a problem using sample categories and images. Include the route, input, and result but remove private URLs and identifiers. Do not attach raw browser exports or screenshots when they expose other material. Use the guidance in [Support](../SUPPORT.md) for normal bugs and [Security](../SECURITY.md) for sensitive findings.
