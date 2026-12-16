# Crate Layout

Preview a rectangular footprint in a rectangular interior, test it at 0° or 90°, and record a fitting orientation. The [demo](demo.html) uses fictional dimensions. The graphic is a scale drawing, not a physical ruler or a shipping safety assessment.

## Integration

Import `index.js` and mount `<ll-crate-layout></ll-crate-layout>`. Assign `.plan` using four whole-number measurements in millimetres: `caseWidth`, `caseHeight`, `objectWidth`, and `objectHeight`. Dimensions use the interior, not exterior, of the case. The API accepts 1–20,000 mm and throws a `RangeError` for invalid inputs.

Swapping object axes changes the two clearances. A negative clearance is overhang; zero is an exact geometric fit, not a recommendation. Set the interior dimensions after allowing for any padding or handling clearance you require. This component does not model weight, height, lifting space, padding deformation, or the shape of an irregular object.

## State

`.preview` returns the orientation being inspected. `.value` is the last recorded fit or `null`. A failed fit cannot be recorded. A changed fit emits `cratelayoutchange` with the frozen fit in `event.detail`. Repeating the same record operation does not emit another event. Assigning a fresh plan clears the last fit silently. The buttons are keyboard and touch operable; reduced motion turns off the footprint transition.
