# Verify Lantern Ledger

Test Lantern Contact Sheet through native controls and the actual standalone demo. A screenshot of a visible lantern cannot establish that a filter was applied, that detail belongs to the right record, or that close restores focus.

## Contents

- [Serve the artifact you intend to verify](#serve-the-artifact-you-intend-to-verify)
- [Exercise the collection contract](#exercise-the-collection-contract)
- [Record source and deployment evidence](#record-source-and-deployment-evidence)

## Serve the artifact you intend to verify

Use the runtime declared by the checkout. Run its declared Node tests, link checker, browser runner, and static build. Open a loopback HTTP server pointed at the staged output, follow the gallery route to the demo, and open the same demo directly in a fresh session. Serving the source tree alone can hide a missing staged asset. Do not use a `file:` URL as a browser-module test.

Read the root instructions for exact commands, and mark tooling that was not run. A previously installed local browser toolchain can work offline; an installation success is not a behavior test.

## Exercise the collection contract

| Scenario | How to exercise it | Assert |
| --- | --- | --- |
| Initial and empty states | Load the demo, then test a fixture with no usable records | Valid initial category and titles, an understandable empty state when applicable, and no load errors |
| Category selection | Use the native controls in **Lantern categories** | Visible cards in **Lantern results** match the category; the committed `.value` agrees |
| Open a card | Activate a named lantern card by button, keyboard, or touch | Detail title and content match the chosen record; focus enters |
| Navigate within detail | Use **Previous lantern** and **Next lantern** inside a filtered category | Navigation stays in that category and does not wrap past either end |
| Close detail | Exercise **Close details** and Escape separately | Detail closes and focus returns to the current card when available |
| Read accepted changes | Capture `lanterncontactsheetchange` while performing the five user actions | Committed detail includes `category`, `records`, `openId`, and the observed action; the detail is frozen |
| Resize and reduced motion | Repeat filter, detail navigation, and dismissal at 390 px with reduced motion enabled | Same result state and reachable focus paths; surrounding page does not overflow horizontally |
| More than one instance | Render two separate sheets and modify one | No change to the other sheet's UI or committed state |

Compare the accepted snapshot, dialog state, event fields, and the actual focused element. Wait on a state change or a visible target rather than a fixed animation timeout. Unit-test collection normalization, but don't substitute a data setter for all keyboard and touch testing. Include record titles that use punctuation and content that would be unsafe if inserted as HTML, and check that the content is rendered as text.

## Record source and deployment evidence

Record the source SHA, browser and version, route, viewport, input, reduced-motion state, and expected versus observed result. Distinguish desktop automation, touch emulation, physical devices, and screen-reader evidence. For hosted results check the exact deployed SHA or revision marker and retrieve the art and scripts from that deployment. Don't claim that a hosted page verifies a package install. See [Release verification](RELEASE.md) and [Browser support](BROWSER_SUPPORT.md).
