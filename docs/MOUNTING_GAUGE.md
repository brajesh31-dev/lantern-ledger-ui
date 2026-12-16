# Mounting Gauge integration

The [demo](../components/mounting-gauge/demo.html) separates a live alignment draft from the recorded position. The paper moves under the cursor; the red pin on the rule stays fixed until you record. The [API reference](../components/mounting-gauge/README.md) describes the element and pure geometry helper.

## Contents
- [Geometry](#geometry)
- [Host lifecycle](#host-lifecycle)
- [Verification](#verification)

## Geometry

The fictional bench is 200 mm wide and the label is 100 mm wide. At zero there are 50 mm margins on both sides. Positive offsets move right. The hard travel limit of 40 mm preserves at least 10 mm of clearance on both sides. A 2.2 SVG-unit-per-mm conversion keeps the drawing aligned with the numbers when the view box scales. It does not make a screen a physical ruler.

## Host lifecycle

Import the module once and mount `<ll-mounting-gauge>`. Set its numeric `.offset` to restore a host-owned record without emitting an event. A consumer can persist the detail of `mountinggaugechange`, not intermediate input values. Keyboard Escape or **Reset draft** resets the draft without changing committed state. The label follows the native range; there is no timeline for repeatedly adjusting the range, and only the recorded pin can animate.

```text
Native range -> draft paper transform and margins
Record -> frozen position and settled pin -> changed event -> host state
Reset -> last recorded offset, with no event
```

## Verification

Tab to the range and press Home, End, or an arrow key. Check that the pin stays at the recorded position during the draft and that Escape restores it. Record at an edge and verify the margins total 100 mm. Verify keyboard focus after submission and repeat recording to confirm duplicate events are suppressed. Under reduced motion, the pin moves to its final location without an animation.
