# Lantern Ledger architecture

Lantern Ledger UI presents a collection of original lantern studies on a light paper surface. Lantern Contact Sheet is the first component: visitors narrow a small collection by category, then inspect a single lantern without leaving the collection.

## Contents

- [Separate the runtime from its collection](#separate-the-runtime-from-its-collection)
- [Understand the visible states](#understand-the-visible-states)
- [Keep transitions out of the data model](#keep-transitions-out-of-the-data-model)
- [Extend the kit carefully](#extend-the-kit-carefully)

## Separate the runtime from its collection

| Layer | Owns | Does not own |
| --- | --- | --- |
| `<ll-lantern-contact-sheet>` | Category navigation, visible records, and local detail interaction | Collection rights, analytics, or application routing |
| Standalone demo | Example category labels, original artwork, and an observable filtering and inspection task | A reimplementation of the component |
| Project gallery | Discoverability and independently useful previews and component links | Registry availability or the rules of another component |
| Embedding application | Its own records, persistence, language, asset permissions, and navigation decisions | Internal CSS classes or frame-by-frame animation |
| Distribution | Source revision, staged media, license, and artifact verification | Inferring that a deployed gallery has published a package |

An independently imported module should not require the gallery stylesheet, a sibling component, or the demonstration images. The staged website and component archive have different asset boundaries. Use [Integration](INTEGRATION.md) when embedding or extending the example.

## Understand the visible states

```mermaid
flowchart LR
  G["Collection records"] --> C["Category selection"]
  C --> V["Visible record subset"]
  V -->|"Activate a record"| D["Open its detail"]
  D -->|"Previous or next, within category"| D
  D -->|"Dismiss"| F["Return focus to its opener"]
  V -->|"No matches"| N["Explain the empty set"]
  C -. "Can update presentation" .-> M["Optional transition"]
  M -. "Never defines selected state" .-> V
```

A category is a filter, not a document detail or a replacement for visible focus. The public inputs are `.records` and `.category`; `.value` is an immutable `{category,records,openId}` snapshot. Detail belongs to a record ID, not its on-screen position. Previous and next remain within the current category and do not wrap. On Escape the component restores the current card when it remains available; if a host removes it, review the fallback explicitly.

## Keep transitions out of the data model

Filtering should produce the same record subset with or without the effect. Detail actions and dismissal should not depend on an animation callback to be operable. The frozen `lanterncontactsheetchange` detail includes the snapshot and an `action` of `filter`, `open`, `previous`, `next`, or `close`. Keep application reads on the documented public API; do not parse printed captions or watch transforms to infer an accepted state. Render lantern titles and descriptions as text, and handle external artwork as a separately owned request.

The paper background, linework, and illustrations explain the collection. A textual state, visible label, or explicitly documented control is still needed for each task. Read [Accessibility](ACCESSIBILITY.md) for focus and motion checks, and [Privacy](PRIVACY.md) for host data boundaries.

## Extend the kit carefully

Each new control should have a distinct visitor task, its own demo and artwork, a stable public boundary, and a meaningful local behavior test. Reuse layout conventions rather than cloning a component and changing labels. Preserve a light surface and give accent colors functional roles, with no fixed color count. Do not reuse a demonstration image just to make a new feature appear populated. Follow [Testing](TESTING.md) and [Release verification](RELEASE.md) before presenting a new channel as ready.
