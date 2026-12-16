# Crate Layout integration

Use the [interactive demo](../components/crate-layout/demo.html) or mount the [package](../components/crate-layout/README.md) with your own rectangular dimensions. No orientation is selected for transport without an explicit record action.

## Geometry

The fit helper subtracts the footprint's width and height from the corresponding case interior dimensions. Rotation swaps the footprint axes, not the case axes. Both clearances must be nonnegative before confirming. Zero is a geometric boundary: if the case must allow handling or protective clearance, supply an already reduced usable interior. This planar check excludes thickness, weight, irregular geometry, and the physical movement needed to lower a piece into a case.

## Rendering and accessibility

A common scale factor governs the interior and footprint, so clearance remains visually in proportion. The numeric text shows absolute millimetres even when the drawing scales. The rotation button works with keyboard and touch. The switch to a failed fit disables recording and explains the overhang without relying on color. Reduced motion snaps to the next orientation.

## State and verification

Inspect `.preview` as a read-only draft and use the immutable `cratelayoutchange` value to store a confirmed orientation. A new host plan clears the old record. Exercise square cases, exact fits, negatives on one axis, both orientations fitting, and rejected dimensions before using the component with real records.
