# Lantern Contact Sheet

Browse a local collection of lantern studies by construction family. Open a detail to read notes and see the original illustration, then continue within the current category or close to the specimen you last viewed.

## Installation

Configure GitHub Packages scope access outside tracked source files.

```sh
npm config set @brajesh31-dev:registry https://npm.pkg.github.com
npm install @brajesh31-dev/lantern-contact-sheet
```

Resolve the bare import through a bundler or import map. For a static page, host the released standalone `index.js` and import it relatively.

## Add a contact sheet

```html
<ll-lantern-contact-sheet id="lanterns"></ll-lantern-contact-sheet>
<script type="module">
  import '@brajesh31-dev/lantern-contact-sheet';
  const sheet = document.querySelector('#lanterns');
  sheet.records = [
    { id: 'pear', title: 'Celadon pear', category: 'Ribbed paper',
      description: 'Celadon paper stretched across bowed ribs.',
      image: './media/pear.webp', alt: 'A pale green ribbed paper lantern.',
      hue: 'celadon' },
    { id: 'lotus', title: 'Dawn lotus', category: 'Folded forms' }
  ];
  sheet.addEventListener('lanterncontactsheetchange', ({ detail }) => {
    console.log(detail.action, detail.category, detail.openId);
  });
</script>
```

Stable ID, title and category are required. Category counts come from loaded metadata, and categories follow first appearance. The empty string selects All; an absent category also falls back to All. The optional hue (apricot, petal, celadon, ink, honey, plum) controls the backing paper and fallback illustration, not the lantern’s documented physical color.

## Controls and access

The category group uses native radio buttons. Arrow keys or touch change category, and the count updates before the decorative settling finishes. Tab reaches named specimen buttons. Their details open in a native dialog with focus on Close details. Use **Previous lantern**, **Next lantern**, or the Left and Right arrow keys; navigation stays in the active subset and does not wrap. Escape or Close returns focus to the last viewed specimen if it remains available. With reduced motion, filters and detail views update without movement. There is no idle animation.

## State and events

| API | Contract |
|---|---|
| `records` | Normalized source records; getter returns copies. Replacing records closes an open detail and retains an existing category, otherwise resets to All. |
| `category` | Current exact category or `''` for All. Host assignment silently changes the filter and closes a detail that was open. |
| `value` | Frozen `{ category, records, openId }`, with frozen filtered records array and record items. `openId` is null when the dialog is closed. |
| `lanterncontactsheetchange` | Frozen bubbling, composed snapshot with `action: 'filter' | 'open' | 'previous' | 'next' | 'close'` after an actual user state change. |

The first 48 records are considered. Empty IDs, titles, or categories, and later duplicate IDs, are omitted. No HTML is interpreted in labels or descriptions. Optional artwork URLs must be relative or HTTP(S) without credentials. The sheet starts thumbnail loading only on included cards, and the component uses a drawn fallback when no image is provided or one fails. It never supplies external images itself. Demo art is original and does not ship in the browser package.

Run `node --test components/lantern-contact-sheet/test/*.test.js` and serve the demo to test category filtering, same-category dialog navigation, focus, keyboard/touch, and reduced motion. Pure `normalizeLanternRecords` and `filterLanternRecords` work without a DOM. Original component and art use the [MIT License](LICENSE).
