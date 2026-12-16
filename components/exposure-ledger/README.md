# Exposure Ledger

A browser-local planner for estimating light exposure over a display period. Record a plan to compare the calculated lux-hours with **your own allowance**. This is a planning calculation, not a conservation recommendation, compliance check, or measurement from a sensor.

## Use from source

[Open the demo](demo.html). Serve this folder over HTTP, then load the module:

```html
<script type="module" src="./index.js"></script>
<ll-exposure-ledger></ll-exposure-ledger>
```

There are no dependencies, persistence, or uploads. The sample plan is fictional.

## Inputs and result

| Input | Accepted values |
| --- | --- |
| Illuminance | 0–150,000 lux |
| Hours per day | 0–24 |
| Display days | 1–3,660 whole days |
| Planning allowance | 1–1,000,000,000,000 lux-hours |

The estimate is `illuminance × hoursPerDay × days`, assuming the same illuminance and daily hours throughout. The scale fills up to 125% of the allowance; the live result reports the uncapped estimate. Displayed values round to two decimal places; the API supplies the numeric calculation. Input limits protect the demo layout and do not imply recommended exposures.

## State and motion

Edits stay as drafts until **Record estimate**. Invalid inputs are rejected by the browser and do not replace the recorded result. The strip moves once on a changed estimate and skips movement under reduced motion; the text is available immediately either way.

- `.plan`: set a complete valid four-number plan silently, or read the current committed inputs. An invalid assignment throws `RangeError`.
- `.value`: frozen committed inputs plus `totalLuxHours`, signed `remainingLuxHours`, `ratio`, and `relation` (`under`, `equal`, or `over`).
- `exposureledgerchange`: bubbles across the shadow boundary when a changed plan is recorded. Its frozen detail equals `.value`.
- `estimateExposure(plan)`: pure calculation for integrations without a DOM.

Run `npm test` in this directory. The demo is not part of the standalone package.
