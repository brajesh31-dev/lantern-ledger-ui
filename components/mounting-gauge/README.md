# Mounting Gauge

Align a fixed 100 mm label on a 200 mm mount. The label follows the native slider while the recorded pin shows your last confirmed position. [Try the demo](demo.html).

## Use

Load `index.js` as a module and insert `<ll-mounting-gauge></ll-mounting-gauge>`. The control has no dependencies and doesn't persist or upload positions. The diagram is a layout aid, not a physical ruler: use the numerical values, not the on-screen size.

## Interaction and state

The whole-number offset runs from −40 to +40 mm, where 0 is centered. The left and right margins are 50 mm plus and minus the offset. Arrow keys work as on a native range input. Record the position with the primary button; Escape or **Reset draft** returns to the recorded offset. Changes in the draft don't move the recorded pin. Reduced motion disables the pin's brief emphasis.

| API | Meaning |
| --- | --- |
| `.offset` | Read or set the committed offset. Setters update silently. |
| `.value` | Immutable offset and margins in millimetres. |
| `mountinggaugechange` | Bubbles across shadow DOM when a changed position is recorded. Its frozen detail is the new value. |
| `mountingMargins(offset)` | Pure calculation; rejects nonintegers and out-of-range offsets. |

Use the **Record position** event for saving the measurement in a host application. Duplicate submissions do not emit a second event. The button remains focused when you record a value.
