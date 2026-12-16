# Integrate Lantern Contact Sheet

Use the independently served browser module or a verified artifact, not an unconfirmed install command. The surrounding page supplies the collection's names, imagery, and meaning.

## Contents

- [Use a standalone module](#use-a-standalone-module)
- [Prepare an inspectable collection](#prepare-an-inspectable-collection)
- [Keep host state explicit](#keep-host-state-explicit)

## Use a standalone module

Copy the entry module identified by the actual component guide, serve it beside your page, and adjust the import path. Place any example image beside the page, or omit `image` and `alt` for a text-only record.

```html
<section aria-labelledby="lantern-studies">
  <h2 id="lantern-studies">Lantern studies</h2>
  <ll-lantern-contact-sheet id="lanterns"></ll-lantern-contact-sheet>
</section>
<script type="module">
  import './lantern-contact-sheet.js';

  const sheet = document.querySelector('#lanterns');
  sheet.records = [
    { id: 'paper-study', title: 'Folded paper study', category: 'Paper',
      description: 'A small shade with a visible folded seam.',
      image: './paper-study.webp', alt: 'Folded paper shade with a single vertical seam' },
    { id: 'frame-study', title: 'Open frame study', category: 'Frame' },
  ];
  sheet.category = 'Paper';
  sheet.addEventListener('lanterncontactsheetchange', ({ detail }) => {
    console.log(detail.action, detail.category, detail.openId);
  });
</script>
```

Use a local HTTP server for development instead of opening the page through `file:`. Ensure the JavaScript has the correct content type. Don't import gallery routing or art to make the example run.

## Prepare an inspectable collection

| Record information | Provide | Review before shipping |
| --- | --- | --- |
| Identity | A stable identifier and a short display title | Filter changes should not conflate two records with the same title |
| Category | One clear grouping a visitor can act on | Use labels that remain legible outside the art and make sense when no results match |
| Artwork | Original or properly licensed lantern studies and meaningful text alternatives | Use local assets for examples, appropriate sizes, and a readable contingency if a request fails |
| Detail | A brief description with significant construction or material details available as text | Do not display ornamental captions as the only source of information |

The sample controls do not establish a museum's metadata standard or the provenance of a real object. Check actual factual collection information before publishing a real exhibit.

## Keep host state explicit

Assign `.records` as an array of `{id,title,category,description?,image?,alt?}` records. Images can use safe relative or HTTP(S) URLs. Set `.category` to an exact category or an empty string for the unfiltered sheet. Read the immutable `.value` snapshot, or use `lanterncontactsheetchange` to receive the corresponding frozen snapshot and completed action after user interaction. Do not read internal attributes to infer that the visitor applied a filter, or rewrite route/storage state in response to animation events. When records can change while a detail dialog is active, test removal and focus fallback deliberately. Preserve scene-independent access to the same information in detail.

The host decides whether to store browsing preferences, load remote images, or collect telemetry. Disclose those choices explicitly and check [Privacy](PRIVACY.md). Use a normal list or grid instead if visitors need broad cross-comparison, full-text search, or a data table.
