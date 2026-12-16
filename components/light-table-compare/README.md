# Light Table Compare

Compare two aligned illustrations by adjusting how much of the left drawing covers the plate. The demo shows a scored lantern pattern and an assembled lantern at the same registration center. The control does not align or process the images for you.

## Installation

Configure authorized GitHub Packages access outside tracked files.

```sh
npm config set @brajesh31-dev:registry https://npm.pkg.github.com
npm install @brajesh31-dev/light-table-compare
```

Resolve the bare import through a bundler or import map. To use the released standalone module, serve `index.js` next to your application and import it relatively.

## Make a comparison

```html
<ll-light-table-compare id="study"></ll-light-table-compare>
<script type="module">
  import '@brajesh31-dev/light-table-compare';
  const table = document.querySelector('#study');
  table.left = { label: 'Cut paper pattern', src: './pattern.webp', alt: 'Flat scored paper.' };
  table.right = { label: 'Assembled lantern', src: './lantern.webp', alt: 'A ribbed lantern.' };
  table.position = 50;
  table.addEventListener('lighttablecomparechange', ({ detail }) => {
    console.log(detail.position, detail.source);
  });
</script>
```

Use labelled artwork with the same registration area and aspect ratio. Both images fill the same rectangle; unmatched aspect ratios may be distorted. Missing or failed images have local drawn fallbacks. Optional host images accept relative URLs or credential-free HTTP(S). The module supplies no externally hosted image.

## Adjust the reveal

Position is the percentage covered by the left artwork, measured from the left edge. At 0% only the right illustration is visible, 50% splits evenly, and 100% shows only the left. **Show left**, **Split evenly**, and **Show right** are direct native button stops.

Use the native **Reveal position** range with arrows or Home/End. Pointer and touch may adjust the range or the visual plate. Horizontal drag captures after intentional movement; vertical touch on the plate still scrolls the page. Escape during a captured plate drag restores the last committed position. The slider is the keyboard equivalent of the plate. Reduced motion removes the small preset or rollback transition.

## State and events

| API | Meaning |
|---|---|
| `left`, `right` | Host artwork metadata `{ label, src?, alt? }`. Getters return frozen normalized fields. |
| `position` | Current display position, integer 0–100. Host writes apply silently and update the committed baseline. |
| `value` | Frozen `{ position, left, right }` with frozen nested artwork metadata. |
| `lighttablecomparechange` | Frozen bubbling, composed snapshot with `source: 'slider' | 'stop' | 'plate'` for a changed committed user adjustment. |

Continuous movement updates the view but does not emit a stream of commits. Native slider change, direct pointer release, or a selected stop commits. Assignments, canceled gestures, and unchanged positions do not emit.

## Verification

The pure `normalizeRevealPosition`, `revealPositionAt`, and `normalizeLightTableImage` helpers work without browser globals. Run `node --test components/light-table-compare/test/*.test.js` and serve the demo to check keyboard, touch, vertical scroll, and reduced motion. The two original demo WebPs are not part of the package. There is no idle animation, persistent storage, or image-processing dependency.

Original component and artwork use the [MIT License](LICENSE).
