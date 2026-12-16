# Custody Trail

A browser-local evidence navigator. Select a custody record to read its note, source, and evidence status. The **Confirmed only** view hides uncertain records without turning them into exact dates. [Try the demo](demo.html).

## Integration

Import `index.js` and insert `<ll-custody-trail></ll-custody-trail>`. Set `.records` to remove fictional examples and supply a host-ordered collection. Each object has a unique ASCII `id`, `title`, display-only `dateLabel`, `evidence`, `description`, and `source`. Valid evidence categories are `confirmed`, `approximate`, and `unverified`. Missing or unknown evidence is unverified. The component does not interpret date labels or sort them.

Selection stays on the same record until it becomes hidden or unavailable, then falls back to the first visible entry. An empty filter has an explicit empty state. Follow the control using Tab and activate rows with Enter or Space; the selected row retains focus.

## Data and events

`.value` is a frozen snapshot with `confirmedOnly` and the selected record or `null`. Listen for `custodytrailchange`; its immutable detail is `{action,value}`, with `action` either `filter` or `select`. Host-supplied records render as text. The component never fetches source records, uploads data, or stores a selection. Reduced motion disables the evidence stamp emphasis.
