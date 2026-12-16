# Exhibition Sequence

Exhibition Sequence lets a gallery editor put objects in intended visitor order. It does not schedule an installation or update any collection system by itself.

- [Install](#install)
- [Use](#use)
- [Data and events](#data-and-events)
- [Keyboard and touch](#keyboard-and-touch)
- [Test](#test)

## Install

With access to GitHub Packages, map the scope to `https://npm.pkg.github.com` in your environment, then install:

```sh
npm install @brajesh31-dev/exhibition-sequence
```

A downloaded versioned package archive also installs with `npm install ./brajesh31-dev-exhibition-sequence-1.0.0.tgz`. Serve the demo as a static site over HTTP; opening it as a local file can prevent loading its ES module.

## Use

```html
<ll-exhibition-sequence></ll-exhibition-sequence>
<script type="module">
  import '@brajesh31-dev/exhibition-sequence';
  const sequence = document.querySelector('ll-exhibition-sequence');
  sequence.items = [
    { id: 'LL-024', title: 'Gauze drum lantern', note: 'At the doorway.' },
    { id: 'LL-031', title: 'Folded lotus shade', note: 'On the center plinth.' }
  ];
  sequence.addEventListener('exhibitionsequencechange', ({detail}) => {
    console.log(detail.order); // Ordered accession IDs
  });
</script>
```

Use a bundler or import map for the package specifier, or import a locally served `index.js` directly. The package contains the control but not its optional demo illustration.

## Data and events

| Entry | Contract |
| --- | --- |
| `.items` | Get the current immutable ordered records. Set an array to replace them silently. |
| `.value` | Frozen snapshot: `{ items, order }`. Order contains the corresponding stable IDs. |
| `exhibitionsequencechange` | Bubbles and crosses shadow boundaries. Fires once after a valid user move with the snapshot, `movedId`, and zero-based `from`/`to`. Does not fire on host updates or blocked edge moves. |
| `normalizeExhibitionItems(items)` | Read the first 80 candidate entries, accepting the first valid record per ID. IDs and titles must be nonempty strings after trimming. IDs, titles, notes are limited to 64, 120 and 280 Unicode code points respectively. Optional `motif`: `drum`, `lotus`, or `lattice` adds a decorative sketch, independent of the item's position and never an accessible substitute for its title. |
| `moveExhibitionItem(items,id,step)` | Pure adjacent move helper; give it normalized records and a step of ±1. Returns the frozen result or null. |

Titles and notes are inserted as text. Changes are local and immediate; implementing Save or persisting the list is the host application's responsibility. Assigning `.items` again replaces the current order and rebuilds the rows.

## Keyboard and touch

Tab to the Move up and Move down buttons, then press Enter or Space. Each button name includes the object title. Focus stays with the moved object's button, even at the edge where the button becomes aria-disabled. The opposite direction remains available. The list changes in reading order, and a polite status reports the new ordinal and total. Touch uses the same targets without requiring a drag. Reduced motion disables the two affected slips' movement without changing the result or announcement.

## Test

Run `npm test` in the component folder for normalization, immutable ordering, and boundary guards. Use `demo.html` to exercise keyboard focus, edge behavior, mobile touch, and reduced-motion rendering. Nothing in the demo calls a server to change or save order.

MIT © 2026 Brajesh Kumar.
