# Contributing to Lantern Ledger UI

Start with a collection task a visitor needs. The lantern studies, light paper palette, and motion should reveal the interaction, not make the controls harder to find.

## Contents

- [Preview the real control](#preview-the-real-control)
- [Scope a contribution](#scope-a-contribution)
- [Report the evidence](#report-the-evidence)

## Preview the real control

Follow the repository's local static preview instructions and open the standalone demo over HTTP. Inspect a real lantern, change a category, and close detail. Use [Testing](docs/TESTING.md) when verifying a staged build. Do not treat a design preview as the running component.

## Scope a contribution

| Change | Include |
| --- | --- |
| Filter or detail behavior | Expected committed state, visible result, event behavior, focus, and equivalent keyboard action |
| Art or styling | Original or properly licensed study, readable alternative text, and real narrow- and wide-layout checks |
| Motion | Both normal and reduced-motion behavior, with identical result and accessible controls |
| A new control | A distinct useful task, an independent module and demo, unique artwork, and a reproducible behavior test |
| Release documentation | Accurate version, channel, source revision, and what actually passed |

Keep changes focused, one meaningful file per commit. Preserve independent runtime and gallery boundaries; see [Architecture](docs/ARCHITECTURE.md). Do not add placeholder files or claims of an installed package before evidence exists.

## Report the evidence

Give the tested revision, route, browser and version, viewport, input method, expected behavior, actual result, and remaining gaps. Distinguish touch emulation, physical hardware, and assistive-technology evidence. Use sample data in reports. Do not commit credentials, screenshots of confidential works, or files you do not have permission to publish. Follow [Accessibility](docs/ACCESSIBILITY.md) and [Release verification](docs/RELEASE.md); a contribution is not authorization to publish.
