# Condition Map

A local annotation station for four named regions of an original Sorrel lantern. Point at an area or use the same four named buttons. Record a state and an optional short note, then download the report as JSON. The diagram is a guide for observation, not a damage detector.

## Contents

- [Open the demo](#open-the-demo)
- [Use the standalone module](#use-the-standalone-module)
- [Review an area](#review-an-area)
- [Data and events](#data-and-events)
- [Verify the component](#verify-the-component)

## Open the demo

Open [the conservation desk](demo.html) through a static server. It identifies the **Upper collar**, **Paper body**, **Folded seam**, and **Lower tie**. Conditions start at **Not examined**, rather than defaulting to **Stable**.

The four review states are descriptive, not clinical or conservation advice. A real collections system should define who can record, approve, or amend a condition report.

## Use the standalone module

Copy [index.js](index.js) next to your HTML and serve both over HTTP. No artwork request, framework, or backend is required. The object plate is included in the module as an original inline illustration.

```html
<ll-condition-map id="report"></ll-condition-map>
<script type="module">
  import "./index.js";
  const report = document.querySelector("#report");
  report.objectId = "LL-C01";
  report.addEventListener("conditionmapchange", ({ detail }) => {
    console.log(detail.action, detail.value.selectedRegion);
  });
</script>
```

This source guide does not claim a package has been published. Use the gallery’s pinned install command after the registry artifact is verified.

## Review an area

| Task | Control |
| --- | --- |
| Choose a point on the illustration | Click or tap the nearest numbered area. |
| Choose without pointing | Tab to a named region and activate it with Enter or Space. |
| Record the condition | Set **Review state** to Not examined, Stable, Monitor, or Attention needed. |
| Add supporting detail | Enter a **Review note** up to 120 characters. The note belongs to the selected area. |
| Save or discard the draft | Use **Apply review** to commit; use **Cancel edits** or Escape in the review fields to discard. Choosing another area discards unapplied changes and says so. |
| Keep a copy | Activate **Download condition JSON**. The report is created in the browser. |

The region buttons indicate selection through pressed state. They also retain visible per-area conditions so moving to another region does not hide what was reviewed. The label is tethered to the active region. An applied review updates that label and briefly settles the marker in place. Reduced motion removes the settle without changing the label or status. On touch, the figure allows vertical page scrolling; a deliberate tap selects the nearest area.

Changes stay in this component instance. Reloading loses the current draft unless a host application handles its own persistence. The component does not collect coordinates, send network requests, or upload reports.

## Data and events

| Interface | Meaning |
| --- | --- |
| `objectId` | Identifier heading and export filename input; defaults to `LL-C01`. |
| `value` | Frozen snapshot with `objectId`, `selectedRegion`, and four frozen region records. |
| `exportText` | The formatted JSON serialization as text. |
| `conditionmapchange` | Bubbling and composed event with frozen `{value, action, source}`. |

Each region record contains `id`, `label`, `state`, and `note`. Stable state IDs are `unexamined`, `stable`, `monitor`, and `attention`. Keep IDs separate from the human-readable labels when integrating the report.

A changed area emits action `select`, with source `map` or `button`. **Apply review** emits action `review` with source `form`. A draft or cancelled review does not emit an update or enter the snapshot. A download includes committed notes only. A JSON download does not generate a network request.

## Verify the component

From the repository root, run `node --test components/condition-map/test/condition-map.test.js`. Then open this demo in a browser and verify that map taps and region buttons reach the same review fields, each region keeps its own state, exported data matches the current observations, and a narrow viewport does not scroll horizontally.

The published module should keep the demo assets out of the package archive. Original code and artwork are provided under the [MIT license](LICENSE).
