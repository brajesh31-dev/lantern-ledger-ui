# Custody Trail integration

The [playable study](../components/custody-trail/demo.html) displays the original record order with separate labels for date precision and evidence. Its data are fictional. See the [component API](../components/custody-trail/README.md) for records, events, and limits.

## Contents

- [Supply records](#supply-records)
- [Work with uncertainty](#work-with-uncertainty)
- [Integrate and verify](#integrate-and-verify)

## Supply records

Set `.records` after mounting `<ll-custody-trail>`. IDs must be unique and stable. Date labels are rendered literally and remain separate from the explicit evidence category. Prepare a deliberate order before passing the list; the control does not infer chronology from incomplete dates. Retain source descriptions and keep personal data out of public examples.

## Work with uncertainty

Use `confirmed`, `approximate`, or `unverified` as evidence status. The filter acts only on that status. An unknown category becomes unverified. A label such as “circa 1948” is not normalized to January 1 and does not imply that the collection knows an exact date. The view neither notarizes entries nor verifies provenance.

## Integrate and verify

Read the frozen value on `custodytrailchange`. Filter actions may select the first visible record or no record after hiding the previous selection. Host record updates do not dispatch an interaction event. Test a source with a missing date, a list with no confirmed records, a duplicate ID, and text containing literal markup. Verify keyboard focus and an unchanged evidence readout with reduced motion enabled.
