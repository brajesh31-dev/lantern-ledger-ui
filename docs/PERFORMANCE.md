# Performance review

Measure the gallery, one standalone sheet, and the consumer archive separately. The paper textures and lantern studies are demonstration assets; a package size does not describe a gallery request or an inspection's responsiveness. No benchmark measurements are asserted by this guide.

## Contents

- [Measure a cold preview](#measure-a-cold-preview)
- [Profile filter and detail changes](#profile-filter-and-detail-changes)
- [Document a comparable result](#document-a-comparable-result)

## Measure a cold preview

Build a named source revision and serve only its output. In a fresh browser context, open the gallery without scrolling, then open a standalone demo in a separate fresh context. Record the resource types, sizes, and dependency paths at a fixed desktop or narrow viewport. Check a full scroll separately so the cold result isn't distorted by deferred images.

The browser's Developer Tools console can describe exposed response sizes:

```js
const entries = [...performance.getEntriesByType('navigation'),
                 ...performance.getEntriesByType('resource')];
console.table(entries.map(({ name, initiatorType, decodedBodySize, transferSize }) =>
  ({ path: new URL(name).pathname, initiatorType, decodedBodySize, transferSize })));
```

This output does not measure decoded image memory or field latency, and a zero-byte entry can reflect a cache or unavailable data. Use the network panel to identify repeated requests. For a component archive separately inspect its manifest and file list; demo and gallery art should not silently ship in the runtime.

## Profile filter and detail changes

| Interaction | Review in a trace |
| --- | --- |
| Deselect or choose a category | Check that accepted filtering is not waiting on effects, and avoid repeated image decodes or layout reads during a single input |
| Open detail and navigate within it | Check image decode and focus as separate costs; avoid blocking the close control while new art arrives |
| Close and reopen rapidly | Look for old animation work or events continuing after the current detail is dismissed |
| Idle or detached | Check whether an effect or event listener keeps scheduling work without visible input |
| Reduced motion | Verify the same updated subset and detail controls without relying on a transition to commit |

Keep readable image detail where it helps inspection. Prefer size-appropriate thumbnails and optional detail assets to blanket compression. When changing presentation, check actual image dimensions, cropping, and focus rather than assuming a smaller file is a better result.

## Document a comparable result

Record baseline and candidate revision, engine/version, route, viewport, cache and throttling settings, input, and trace or request list. Explain changes at the boundary where they occur. Re-run [behavior verification](TESTING.md) to confirm that filter state and focus remain correct. Measure a public deployment separately, and do not infer archive integrity from a network trace.
