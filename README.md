<div align="center">

# Lantern Ledger UI

**A print-like craft archive for the browser.** Browse six original lantern studies, then compare the cut pattern and finished form on a shared light table.

[Exhibition desk example](examples/exhibition-desk/index.html) · [Starter guide](TEMPLATE.md) · [Use this template](https://github.com/brajesh31-dev/lantern-ledger-ui/generate) · [Live gallery](https://brajesh31-dev.github.io/lantern-ledger-ui/) · [Try Lantern Contact Sheet](components/lantern-contact-sheet/demo.html) · [Try Light Table Compare](components/light-table-compare/demo.html) · [Try Accession Label Composer](components/accession-label-composer/demo.html) · [Try Exhibition Sequence](components/exhibition-sequence/demo.html) · [Try Condition Map](components/condition-map/demo.html) · [Try Exposure Ledger](components/exposure-ledger/demo.html) · [Try Mounting Gauge](components/mounting-gauge/demo.html) · [Try Custody Trail](components/custody-trail/demo.html) · [Try Crate Layout](components/crate-layout/demo.html)

<img src="art/archive-preview.jpg" width="845" alt="Lantern Ledger’s contact sheet with the Honey oval specimen open for examination">

</div>

Lantern Ledger’s first study is **Lantern Contact Sheet**, a standalone browser component for browsing a small set of records. The demo separates category selection from object inspection and keeps the current category in view as you move between records. Replace the six paper lantern fixtures with your own records and images without taking the gallery layout with them. **Light Table Compare** is a separate control for revealing two registered images on one surface; it is not a different view of the contact sheet.

## Contents

- [🏮 Open the archive](#open-the-archive)
- [📦 Use the standalone module](#use-the-standalone-module)
- [⌨️ Filter, inspect, and return](#filter-inspect-and-return)
- [🔎 Compare two drawings](#compare-two-drawings)
- [🏷️ Compose an accession label](#compose-an-accession-label)
- [↕️ Order the exhibition](#order-the-exhibition)
- [Inspect and record condition](#inspect-and-record-condition)
- [🧭 Architecture](#architecture)
- [🧪 Run and verify](#run-and-verify)
- [📚 Documentation and support](#documentation-and-support)
- [⚖️ License and artwork](#license-and-artwork)

## Distribution channels

| Channel | What you get |
| --- | --- |
| [GitHub Pages](https://brajesh31-dev.github.io/lantern-ledger-ui/) | All nine playable demos and standalone JavaScript downloads. |
| GitHub Packages | A separate scoped package for each component; GitHub Packages authentication may be required. |
| [GitHub Releases](https://github.com/brajesh31-dev/lantern-ledger-ui/releases) | Immutable component archives, checksums, and the source starter and ready-to-serve static bundle when published. |
| [GitHub template](https://github.com/brajesh31-dev/lantern-ledger-ui/generate) | Create a new project from the source without copying its Git history. |
| [Component registry](https://brajesh31-dev.github.io/lantern-ledger-ui/r/registry.json) | Copy one standalone module with its MIT notice into an existing app. |

Choose any slug from the package table below. For a registry install, replace `condition-map` with that slug:

```sh
npx shadcn@latest add https://brajesh31-dev.github.io/lantern-ledger-ui/r/condition-map.json
```

The CLI writes `public/lantern-ledger/condition-map.js`; import or serve that module from your project. This is source distribution, not a React component or a public npm package.

## Open the archive

Start in **All** to see the full set. Choose **Ribbed paper**, **Folded forms**, or **Lattice** to narrow the sheet, then open a named lantern for its description. Previous and Next in the detail view move within the current category. Closing the view returns to the sheet so you can compare another specimen.

| Goal | Choose | Why |
| --- | --- | --- |
| Browse a small collection where the image sets context | Lantern Contact Sheet | The reduced sheet remains legible, and details open without a page transition. |
| Compare two aligned visual studies | Light Table Compare | The divider compares the same position across two plates. |
| Prepare a specimen label | Accession Label Composer | See title, accession ID, and provenance together before printing or sharing. |
| Arrange a visitor route | Exhibition Sequence | Move an exhibit one position and keep its identity, focus, and notes attached. |
| Check rectangular clearance | Crate Layout | Rotate a footprint and record an orientation that fits. |
| Trace custody evidence | Custody Trail | Review dated and approximate records without treating them as equivalent. |
| Align a specimen label | Mounting Gauge | Slide the label, compare the two margins, and record the position. |
| Estimate a display period | Exposure Ledger | Record a lux-hours estimate against an allowance you provide. |
| Record a condition observation | Condition Map | Choose a named part of the lantern, apply a review, and export the committed notes. |
| Compare exact specifications | A table or structured side-by-side view | It is easier to compare values when several records remain visible. |
| Search or facet a large catalog | A dedicated results page | Filtering this local sheet is not an index, query service, or pagination system. |
| Reference one object externally | A permanent detail route | A local inspection dialog does not give each record a shareable URL. |

## Use the standalone module

| Route | Status | Use |
| --- | --- | --- |
| Browser JavaScript | Available from source | Download [Lantern Contact Sheet](components/lantern-contact-sheet/index.js) or [Light Table Compare](components/light-table-compare/index.js) and serve the module with your HTML. |
| GitHub Pages | Published gallery | [Open the hosted gallery](https://brajesh31-dev.github.io/lantern-ledger-ui/) for demos and downloads. The site and registry package are verified separately. |
| GitHub Packages | Lantern Contact Sheet v1.0.0 | [Package details](https://github.com/brajesh31-dev/lantern-ledger-ui/pkgs/npm/lantern-contact-sheet); authenticate to GitHub Packages before installing. |
| GitHub Release archive | Lantern Contact Sheet v1.0.0 | [Release and checksums](https://github.com/brajesh31-dev/lantern-ledger-ui/releases/tag/lantern-contact-sheet-v1.0.0) or [download the .tgz](https://github.com/brajesh31-dev/lantern-ledger-ui/releases/download/lantern-contact-sheet-v1.0.0/brajesh31-dev-lantern-contact-sheet-1.0.0.tgz). |
| GitHub Packages | Light Table Compare v1.0.0 | [Package details](https://github.com/users/brajesh31-dev/packages/npm/package/light-table-compare). |
| GitHub Release archive | Light Table Compare v1.0.0 | [Release and checksums](https://github.com/brajesh31-dev/lantern-ledger-ui/releases/tag/light-table-compare-v1.0.0) or [download the .tgz](https://github.com/brajesh31-dev/lantern-ledger-ui/releases/download/light-table-compare-v1.0.0/brajesh31-dev-light-table-compare-1.0.0.tgz). |
| GitHub Packages | Accession Label Composer v1.0.0 | [Package details](https://github.com/users/brajesh31-dev/packages/npm/package/accession-label-composer). |
| GitHub Release archive | Accession Label Composer v1.0.0 | [Release and checksums](https://github.com/brajesh31-dev/lantern-ledger-ui/releases/tag/accession-label-composer-v1.0.0) or [download the .tgz](https://github.com/brajesh31-dev/lantern-ledger-ui/releases/download/accession-label-composer-v1.0.0/brajesh31-dev-accession-label-composer-1.0.0.tgz). |
| Exhibition Sequence | GitHub Packages / GitHub Release | [Package](https://github.com/brajesh31-dev/lantern-ledger-ui/pkgs/npm/exhibition-sequence) · [v1.0.0 archive](https://github.com/brajesh31-dev/lantern-ledger-ui/releases/tag/exhibition-sequence-v1.0.0) · [Download JavaScript](components/exhibition-sequence/index.js). |
| Condition Map | GitHub Packages / GitHub Release | [Package](https://github.com/brajesh31-dev/lantern-ledger-ui/pkgs/npm/condition-map) · [v1.0.0 archive](https://github.com/brajesh31-dev/lantern-ledger-ui/releases/tag/condition-map-v1.0.0) · [Download JavaScript](components/condition-map/index.js). |
| Exposure Ledger | GitHub Packages / GitHub Release | [Package](https://github.com/brajesh31-dev/lantern-ledger-ui/pkgs/npm/exposure-ledger) · [v1.0.0 archive](https://github.com/brajesh31-dev/lantern-ledger-ui/releases/tag/exposure-ledger-v1.0.0) · [Download JavaScript](components/exposure-ledger/index.js). |
| Mounting Gauge | GitHub Packages / GitHub Release | [Package](https://github.com/brajesh31-dev/lantern-ledger-ui/pkgs/npm/mounting-gauge) · [v1.0.0 archive](https://github.com/brajesh31-dev/lantern-ledger-ui/releases/tag/mounting-gauge-v1.0.0) · [Download JavaScript](components/mounting-gauge/index.js). |
| Custody Trail | GitHub Packages / GitHub Release | [Package](https://github.com/brajesh31-dev/lantern-ledger-ui/pkgs/npm/custody-trail) · [v1.0.0 archive](https://github.com/brajesh31-dev/lantern-ledger-ui/releases/tag/custody-trail-v1.0.0) · [Download JavaScript](components/custody-trail/index.js). |
| Crate Layout | GitHub Packages / GitHub Release | [Package](https://github.com/brajesh31-dev/lantern-ledger-ui/pkgs/npm/crate-layout) · [v1.0.0 archive](https://github.com/brajesh31-dev/lantern-ledger-ui/releases/tag/crate-layout-v1.0.0) · [Download JavaScript](components/crate-layout/index.js). |

After authenticating to **GitHub Packages**, install the published component you need:

```sh
npm install @brajesh31-dev/lantern-contact-sheet@1.0.0 --registry=https://npm.pkg.github.com
npm install @brajesh31-dev/light-table-compare@1.0.0 --registry=https://npm.pkg.github.com
npm install @brajesh31-dev/accession-label-composer@1.0.0 --registry=https://npm.pkg.github.com
npm install @brajesh31-dev/exhibition-sequence@1.0.0 --registry=https://npm.pkg.github.com
npm install @brajesh31-dev/condition-map@1.0.0 --registry=https://npm.pkg.github.com
npm install @brajesh31-dev/exposure-ledger@1.0.0 --registry=https://npm.pkg.github.com
npm install @brajesh31-dev/mounting-gauge@1.0.0 --registry=https://npm.pkg.github.com
npm install @brajesh31-dev/custody-trail@1.0.0 --registry=https://npm.pkg.github.com
npm install @brajesh31-dev/crate-layout@1.0.0 --registry=https://npm.pkg.github.com
```

The command targets GitHub Packages, not public npm. For a project that uses multiple registries, you can set `@brajesh31-dev:registry=https://npm.pkg.github.com` in the project's `.npmrc` and leave other package scopes on their normal registries. Do not commit authentication credentials.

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

## Compare two drawings

[Try Light Table Compare](components/light-table-compare/demo.html) to reveal the **Cut paper pattern** or **Assembled lantern**. Use the reveal slider for a continuous split, or use **Show left**, **Split evenly**, and **Show right**. Use matched image dimensions and align the subjects before passing them to the component: it reveals the layers but does not correct their positioning.

```html
<ll-light-table-compare id="light-table"></ll-light-table-compare>
<script type="module">
  import "./light-table-compare.js";
  const table = document.querySelector("#light-table");
  table.left = { label: "Cut paper pattern", src: "./pattern.svg", alt: "Pattern cut from rice paper" };
  table.right = { label: "Assembled lantern", src: "./lantern.svg", alt: "Lantern assembled on a ribbed frame" };
  table.position = 50;
  table.addEventListener("lighttablecomparechange", ({ detail }) => {
    console.log(detail.position, detail.source);
  });
</script>
```

| Interface | Meaning |
| --- | --- |
| `left`, `right` | Plate records with a `label` and optional `src` and `alt`. |
| `position` | Reveal position from 0 to 100. |
| `value` | State snapshot containing `position`, `left`, and `right`. |
| `lighttablecomparechange` | Reports the new position and whether the change came from the `slider`, direct `plate` input, or a `stop` button. |

Keep meaningful labels outside the drawings. If the user needs to compare two incompatible crops or independent dimensions, present the images side by side instead.

## Compose an accession label

[Try Accession Label Composer](components/accession-label-composer/demo.html). Enter the **Object title**, **Accession ID**, and **Provenance note**. The proof is designed as a 90 × 55 mm label in print. **Copy label text** and **Download label text** export plain text, not the printed layout.

```html
<ll-accession-label-composer id="accession-label"></ll-accession-label-composer>
<script type="module">
  import "./accession-label-composer.js";
  const composer = document.querySelector("#accession-label");
  composer.label = {
    title: "Honey oval",
    accessionId: "LL-05",
    provenance: "Rice paper over a cane frame.",
  };
  composer.addEventListener("accessionlabelexport", ({ detail }) => {
    console.log(detail.label.accessionId, detail.method);
  });
</script>
```

| Interface | Meaning |
| --- | --- |
| `label` | Host-provided `{title, accessionId, provenance}`. |
| `value` | Frozen valid label snapshot, or `null` while invalid. |
| `exportText` | Plain-text form of the label. |
| `accessionlabelexport` | Frozen `{label, text, method}` after clipboard success or a local download request. |

The proof does not allocate identifiers or replace the main collection record.

## Order the exhibition

[Try Exhibition Sequence](components/exhibition-sequence/demo.html). Move the folded lotus shade up to put it first, then move it down to restore the original order. The activation focuses the same record’s control and announces the new position. At either end, the unavailable direction leaves the order unchanged. Hosts can receive the new ordered IDs through `exhibitionsequencechange`. Nothing is sent or persisted by the component. See the [integration guide](docs/EXHIBITION_SEQUENCE.md) for event and keyboard examples.

## Inspect and record condition

[Try Condition Map](components/condition-map/demo.html). Select Folded seam on the illustration or with the named keyboard control, choose Monitor, add a short observation, and apply the review. Escape or Cancel edits restores the previous record. The download contains only committed reviews; the component never uploads reports. The drawing locates areas for inspection, not defects. See the [integration guide](docs/CONDITION_MAP.md) for focus and event examples.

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
- **Second runtime:** [Light Table Compare](components/light-table-compare/index.js) manages the two plate records and their shared reveal position independently.
- **Third runtime:** [Accession Label Composer](components/accession-label-composer/index.js) owns a form, label proof, and local export.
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
| Reveal controls | The native slider and stop buttons expose the corresponding two-plate state. |
| Keyboard and exit | Tab reaches controls, Escape closes the detail view, and focus returns to the correct tile. |
| Reorder without dragging | A directional command updates the room order and announces the committed position. |
| Narrow viewport and reduced motion | The page does not overflow sideways; labels and controls remain available. |
| Release verification | Check the exact site revision, downloaded artifact, and installed package separately if publishing. |

## Documentation and support

| Need | Start here |
| --- | --- |
| Component data and events | [Lantern Contact Sheet API](components/lantern-contact-sheet/README.md) · [Light Table Compare API](components/light-table-compare/README.md) · [Accession Label Composer API](components/accession-label-composer/README.md) · [Exhibition Sequence API](components/exhibition-sequence/README.md) · [Condition Map API](components/condition-map/README.md) · [Exposure Ledger API](components/exposure-ledger/README.md) · [Mounting Gauge API](components/mounting-gauge/README.md) · [Custody Trail API](components/custody-trail/README.md) · [Crate Layout API](components/crate-layout/README.md) |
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
