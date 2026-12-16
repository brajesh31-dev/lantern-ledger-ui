# Accession Label Composer

Compose a small museum accession label, preview it as you type and export it locally. The preview is printable as a 90 × 55 mm label. Neither the component nor the gallery sends label data anywhere.

## Installation

Configure authorized GitHub Packages access without adding registry credentials to tracked files.

```sh
npm config set @brajesh31-dev:registry https://npm.pkg.github.com
npm install @brajesh31-dev/accession-label-composer
```

Resolve the package through a bundler or an import map. For build-free use, serve the standalone released `index.js` beside the page and import it with a relative URL.

## Compose a label

```html
<ll-accession-label-composer id="label"></ll-accession-label-composer>
<script type="module">
  import '@brajesh31-dev/accession-label-composer';
  const composer = document.querySelector('#label');
  composer.label = {
    title: 'Celadon pear lantern',
    accessionId: 'LL-002',
    provenance: 'Study collection; workshop origin not recorded.'
  };
  composer.addEventListener('accessionlabelexport', ({ detail }) => {
    console.log(detail.method, detail.label.accessionId);
  });
</script>
```

Enter **Object title**, **Accession ID**, and an optional **Provenance note**. Add only information appropriate to the printed label; the component cannot verify provenance or assess disclosure rights. The preview uses literal text.

## Print or export

Print the demo at **100%** or **Actual size** in the browser print dialog. Its print stylesheet renders the label at 90 × 55 mm; device settings and application print styles may affect output. The standalone module hides its own controls during print, not unrelated host content.

Use **Copy label text** to request browser clipboard permission. If unsupported or refused, the component exposes a selected text box for manual copying. **Download label text** requests a text-file save from a short-lived local Blob, whose URL is revoked after the request. It does not verify that a browser actually saved the file. Copy and downloads are explicit actions; typing does not copy, save, or dispatch an export event.

Keyboard and touch use the same native controls. The label gives a brief settle cue after an export on devices that allow motion; reduced motion omits the cue. Host page width controls the on-screen preview, not its print size.

## Data and events

| API | Meaning |
|---|---|
| `label` | Host fields `{ title, accessionId, provenance? }`; getter returns the normalized snapshot or `null`. |
| `value` | Frozen currently valid label, or `null`. |
| `exportText` | Deterministic UTF-8 text with LF line ends, or empty if invalid. |
| `accessionlabelexport` | Frozen bubbling/composed `{ label, text, method }`. Method is `copy` or `download`. Captures the exact bytes requested in the action. |

Object title is required, with up to 100 code units. IDs contain 1–32 ASCII letters, digits, dots, hyphens or underscores, and start with a letter or digit. Provenance allows up to 220 code units. Whitespace and control characters are collapsed to spaces; optional blank provenance is left out of the export.

The functions `normalizeAccessionLabel`, `formatAccessionLabel`, and `accessionLabelFilename` work without a DOM. Run `node --test components/accession-label-composer/test/*.test.js` for basic text and filename checks and serve the demo locally for clipboard, download and print styling verification.

Original component and artwork use the [MIT License](LICENSE).
