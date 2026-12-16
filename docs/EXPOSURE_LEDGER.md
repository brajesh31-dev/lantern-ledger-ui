# Exposure Ledger integration

Use this browser-local control to compare a proposed lighting plan with an allowance you supply. It does not read a meter or decide what exposure is appropriate.

## Contents

- [Embed](#embed)
- [Observe committed state](#observe-committed-state)
- [Verify your integration](#verify-your-integration)

## Embed

Load the dependency-free [module](../components/exposure-ledger/index.js) and mount `<ll-exposure-ledger>`. The [playable demo](../components/exposure-ledger/demo.html) is a working example. The [component API](../components/exposure-ledger/README.md) documents units and input boundaries.

## Observe committed state

The browser checks numeric bounds before submission. Draft inputs remain independent of the last recorded estimate. Listen for `exposureledgerchange` to update your application only after a changed valid plan is recorded.

```text
Draft fields -> browser validation -> record estimate -> immutable value + live result
```

Programmatic initialization through `.plan` does not emit an event. Nothing is persisted or uploaded. For variable light, calculate separate periods rather than treating a constant value as representative.

## Verify your integration

Use Tab to reach each input and submit with Enter. An invalid number should leave the previous estimate in place. With reduced motion enabled, the output updates without moving the ink strip. At narrow widths the figure and form should fit without horizontal scrolling. An estimate above the scale must still report its full value in text.
