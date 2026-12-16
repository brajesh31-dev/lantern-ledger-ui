# Accessibility

A visitor needs to browse lanterns, narrow the contact sheet, inspect a record, and return to browsing without relying on its printed texture, hue, or animation. These criteria apply to the component and to the page that embeds it.

## Contents

- [Navigation and inspection](#navigation-and-inspection)
- [Focus and detail content](#focus-and-detail-content)
- [Motion and visual clarity](#motion-and-visual-clarity)
- [Review actual evidence](#review-actual-evidence)

## Navigation and inspection

| Visitor task | Equivalent input | Verify |
| --- | --- | --- |
| Identify the current category | Read its label and programmatic selection state | Result names correspond to the selected category; color is not the only cue |
| Change the category | Use the native radio controls in **Lantern categories** | The same cards are reachable and the result count or empty state makes sense |
| Inspect one lantern | Activate its named card with keyboard, touch, or pointer | The detail title and artwork belong to the activated record |
| Dismiss detail | Use **Close details** or Escape | Focus returns to the opener, or to a deliberate fallback if it disappeared |
| Inspect adjacent lanterns | Use **Previous lantern** or **Next lantern** in detail | Only current-category lanterns are available; the sequence does not wrap |
| Continue through the page | Use Tab and Shift+Tab | Closed content doesn't intercept focus; a modal detail doesn't allow focus behind it |

Do not assign a tab or menu role just because the category controls look like printed tabs. Preserve the actual semantics and supported keys of the implementation. The appearance of a folded label is not a keyboard instruction.

## Focus and detail content

Test the real focused element. Opening detail should move focus to a meaningful place, and the dialog should have a name matching the record or visible heading. Closing it should not move focus to the top of the page. When filtering or modifying data programmatically while a detail is open, check what happens if the opener is no longer rendered.

Use brief, useful alternative text when construction, shape, or material matters to the task. Do not simply repeat the caption, or make a title part of a decorative graphic. If result changes are announced, announce the accepted result, not movement of every paper card or the position of a transition.

## Motion and visual clarity

Repeat the full navigation and detail task with reduced motion. A shorter or instant effect should leave the same visible subset, accessible names, controls, and focus destination. At narrow widths and enlarged text, ensure categories remain reachable, titles wrap without clipping, and the detail dismiss action can be reached without horizontal page scrolling.

Check focus contrast against the actual paper, ink, accents, and artwork. Selected, focused, and unavailable states should remain distinct, including in forced colors where supported. Keep touch controls usable without needing fine, exact gestures.

## Review actual evidence

1. Use keyboard alone to change categories, open a record, dismiss it, and leave the sheet.
2. Repeat on physical touch or clearly labeled emulation, then scroll the surrounding page.
3. Repeat with reduced motion, increased zoom, and a narrow viewport. Verify result and focus, not just the transition.
4. Use a named browser and screen reader together before claiming that pairing. Check names, descriptions, focus changes, and any repeated announcement.

Automated DOM evidence is not a screen-reader certification. See [Browser support](BROWSER_SUPPORT.md) and [Testing](TESTING.md) for evidence boundaries.
