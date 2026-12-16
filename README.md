<div align="center">

# Lantern Ledger UI

**A print-like craft archive for the browser.** Filter six original paper lantern studies and open a specimen without leaving the collection behind.

[Gallery source](index.html) · [Try Lantern Contact Sheet](components/lantern-contact-sheet/demo.html) · [Component API](components/lantern-contact-sheet/README.md)

<img src="art/archive-preview.jpg" width="845" alt="Lantern Ledger’s contact sheet with the Honey oval specimen open for examination">

</div>

Lantern Ledger’s first study is **Lantern Contact Sheet**, a standalone browser component for browsing a small set of records. The demo separates category selection from object inspection and keeps the current category in view as you move between records. Replace the six paper lantern fixtures with your own records and images without taking the gallery layout with them.

## Contents

- [🏮 Open the archive](#open-the-archive)
- [📦 Use the standalone module](#use-the-standalone-module)
- [⌨️ Filter, inspect, and return](#filter-inspect-and-return)
- [🧭 Architecture](#architecture)
- [🧪 Run and verify](#run-and-verify)
- [📚 Documentation and support](#documentation-and-support)
- [⚖️ License and artwork](#license-and-artwork)

## Open the archive

Start in **All** to see the full set. Choose **Ribbed paper**, **Folded forms**, or **Lattice** to narrow the sheet, then open a named lantern for its description. Previous and Next in the detail view move within the current category. Closing the view returns to the sheet so you can compare another specimen.

| Goal | Choose | Why |
| --- | --- | --- |
| Browse a small collection where the image sets context | Lantern Contact Sheet | The reduced sheet remains legible, and details open without a page transition. |
| Compare exact specifications | A table or structured side-by-side view | It is easier to compare values when several records remain visible. |
| Search or facet a large catalog | A dedicated results page | Filtering this local sheet is not an index, query service, or pagination system. |
| Reference one object externally | A permanent detail route | A local inspection dialog does not give each record a shareable URL. |

## Use the standalone module

| Route | Status | Use |
| --- | --- | --- |
| Browser JavaScript | Source available in this tree | Copy [the module](components/lantern-contact-sheet/index.js) as `lantern-contact-sheet.js`, then serve it alongside your HTML. The gallery download returns the same file. |
| GitHub Pages | Intended gallery and demo host | The project declares canonical URLs for deployment. Verify the deployed revision separately. |
| GitHub Packages and versioned archives | Verified separately from the gallery | Use registry commands or archive links only after a version is published and confirmed. |

### Minimal integration

Serve the script, HTML, and your chosen artwork over HTTP. IDs must stay stable when the host changes a title or reorders its own records. The example image paths are your files, not dependencies of the component.

```html
<ll-lantern-contact-sheet id="archive"></ll-lantern-contact-sheet>
<script type="module">
  import "./lantern-contact-sheet.js";

  const archive = document.querySelector("#archive");
  archive.records = [
    {
      id: "apricot-barrel",
      title: "Apricot barrel",
      category: "Ribbed paper",
      description: "Apricot paper over a close-set rib frame.",
      image: "./apricot-barrel.webp",
      alt: "Orange barrel-shaped lantern with visible horizontal rings",
    },
    {
      id: "indigo-cylinder",
      title: "Indigo cylinder",
      category: "Lattice",
      description: "An ink-blue shade with a visible crossed frame.",
      image: "./indigo-cylinder.webp",
      alt: "Blue cylindrical lantern with a rectangular lattice",
    },
  ];
  archive.category = "Ribbed paper";

  archive.addEventListener("lanterncontactsheetchange", ({ detail }) => {
    console.log(detail.action, detail.category, detail.openId);
  });
</script>
```

| Interface | What it contains |
| --- | --- |
| `records` | Records with `id`, `title`, and `category`; optional `description`, `image`, `alt`, and `hue`. |
| `category` | The current category. Use `""` to show all records. |
| `value` | Frozen view snapshot `{category, records, openId}`. |
| `lanterncontactsheetchange` | Frozen event detail with the view snapshot and an `action` of `filter`, `open`, `previous`, `next`, or `close`. |

The component does not require the archive’s artwork. Give every visible card a useful title and category, and describe distinguishing image traits in its alternative text.

## Filter, inspect, and return

| Input or task | What to do |
| --- | --- |
| Change the selection of records | Use the category radios. Native radio keyboard navigation is available. |
| Inspect a lantern | Activate its named **View** control from the sheet. The **Lantern details** dialog opens on that specimen. |
| Move through the filtered set | Use **Previous lantern** or **Next lantern** within the dialog. |
| Return to the collection | Use **Close details** or Escape; focus returns to the current lantern tile. |
| Use reduced motion or no imagery | The category labels, names, and native controls still describe and operate the same view. |

If a category cannot stand on its own as text, revise it before relying on color-coded cards. Keep the archive navigation in the page’s reading order and never require an animation to signal which category is active.

## Architecture

```mermaid
flowchart LR
  H["Host supplies records and category"] --> C["Component normalizes records"]
  C --> F["Render category radios and matching cards"]
  F -->|"Activate a category"| F
  F -->|"View a specimen"| D["Open a local detail dialog"]
  D -->|"Previous / Next"| D
  D -->|"Close or Escape"| F
  F --> E["User view changes emit a frozen snapshot"]
  D --> E
```

- **Runtime:** [one module](components/lantern-contact-sheet/index.js) registers `ll-lantern-contact-sheet` and owns the sheet and detail view.
- **Fixture:** [the isolated demo](components/lantern-contact-sheet/demo.html) supplies the six paper lantern examples.
- **Gallery:** [root HTML](index.html), [gallery styles](studio.css), and [preview art](art/archive-preview.jpg) introduce the study. They are not runtime dependencies.

## Run and verify

```sh
npm ci
npm test
npx playwright install chromium
npm run build
npm run serve -- dist
```

In a separate terminal, run `npm run test:browser` for the integrated browser checks.

| Check | Expected |
| --- | --- |
| Gallery link and download | **Try Lantern Contact Sheet** opens the actual study, and **Download JS** provides the standalone module. |
| Filter change | The selected native radio and displayed records agree. |
| Detail navigation | Previous and Next stay inside the selected category. |
| Keyboard and exit | Tab reaches controls, Escape closes the detail view, and focus returns to the correct tile. |
| Narrow viewport and reduced motion | The page does not overflow sideways; labels and controls remain available. |
| Release verification | Check the exact site revision, downloaded artifact, and installed package separately if publishing. |

## Documentation and support

| Need | Start here |
| --- | --- |
| Component data and events | [Lantern Contact Sheet API](components/lantern-contact-sheet/README.md) |
| Interact with the original collection | [Demo](components/lantern-contact-sheet/demo.html) |
| Inspect the archive artwork or layout | [Preview image](art/archive-preview.jpg) · [Gallery](index.html) |
| Integrate records and listen for view changes | [Architecture](docs/ARCHITECTURE.md) · [Integration](docs/INTEGRATION.md) |
| Review keyboard, browser, and motion behavior | [Accessibility](docs/ACCESSIBILITY.md) · [Browser support](docs/BROWSER_SUPPORT.md) |
| Understand loading and test the result | [Performance](docs/PERFORMANCE.md) · [Testing](docs/TESTING.md) |
| Review data handling or report a security issue | [Privacy](docs/PRIVACY.md) · [Security policy](SECURITY.md) |
| Prepare a release or start from the source | [Release guide](docs/RELEASE.md) · [Template guide](TEMPLATE.md) |
| Ask for help or suggest a change | [Support](SUPPORT.md) · [Contributing](CONTRIBUTING.md) |

Include the source or site revision, viewport, browser, input method, reduced-motion setting, and the fewest actions needed to reproduce the problem. For category or dialog issues, mention the visible category and the lantern that was open.

## License and artwork

Original Lantern Ledger UI code is licensed under the [MIT License](LICENSE). The paper lanterns and preview plate were made for this collection. They illustrate the demo and are not needed to use the standalone module.

Made by [Brajesh Kumar](https://github.com/brajesh31-dev) · `brajesh31` / `brajesh31-dev`
