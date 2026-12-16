# Condition Map integration

Condition Map ties a small condition observation to a named region on original object artwork. The basic example shows a Sorrel lantern with four named regions: Upper collar, Paper body, Folded seam, and Lower tie. Treat it as a record-making aid. A map entry is not a diagnosis, conservation treatment, remote approval, or evidence that a person inspected a physical object.

## Contents

- [Prepare the object and observation](#prepare-the-object-and-observation)
- [Work without relying on the image](#work-without-relying-on-the-image)
- [Export and handle the local JSON](#export-and-handle-the-local-json)
- [Verify the integration](#verify-the-integration)

## Prepare the object and observation

Use one relevant object image, with a meaningful title and alternative text. The exported or displayed note should still communicate its relevant area and condition if a visitor cannot see the marker. For example, “Shallow crease near the lower paper seam” is more useful than “Problem here.” Use demonstration content where object details must remain private.

| Information | Review |
| --- | --- |
| Object identity | Use a non-sensitive identifier that stays meaningful alongside the image. |
| Observation | Describe what is visible, and avoid presenting a guessed cause as a fact. |
| Location | Keep the location meaningful when the image changes size. Do not treat browser pixels as an archival coordinate system unless explicitly intended. |
| Visual indication | Combine a visible marker with a textual note or accessible control; do not depend on color alone. |

## Work without relying on the image

Make the accepted annotation reachable by a non-pointer path. Activate a native region button with the keyboard instead of selecting a point on the graphic. Change **Review state** using its native control (Not examined, Stable, Monitor, or Attention needed), and optionally enter a **Review note**. Select **Apply review** to commit both fields together. **Cancel edits** or Escape in the review form discards the draft; selecting another region also discards any unapplied edits. Check that accessible names identify the selected region rather than an unexplained marker number. An operator must be able to review notes away from the exact image position.

Check focus when moving between regions and editing their review notes. With reduced motion enabled, location, selected state, and available controls should remain usable even when a visual accent is removed.

## Export and handle the local JSON

Activate **Download condition JSON** and inspect the downloaded file before forwarding or archiving it. The component also exposes `.exportText` for inspecting the text without downloading, and a frozen `.value` snapshot with `objectId`, `selectedRegion`, and `regions`. The region records contain `id`, `label`, `state`, and `note`. If the host does not set `.objectId`, the example identifier is `LL-C01`.

```js
const map = document.querySelector('ll-condition-map');
map.objectId = 'demo-lantern';
map.addEventListener('conditionmapchange', ({ detail }) => {
  console.log(detail.action, detail.source, detail.value.selectedRegion);
});
```

Only an applied review emits a review action. The bubbling event distinguishes `select` from `review` and identifies `map`, `button`, or `form` input. Local export and local download do not imply upload, synchronization, or server-side validation. The host owns any later transmission or persistence. Before accepting exports from another version, validate the actual shape rather than assuming every file from a viewer follows the same schema.

Use samples when testing exports. Free-text descriptions and identifiers can be confidential, even when the image bytes are not included. Do not email, upload, or attach a downloaded file automatically. If an embedding application imports these records, validate the file and its values on its own side rather than relying on previously displayed text.

## Verify the integration

| Check | Assert |
| --- | --- |
| Review an existing marker | Visible and accessible descriptions agree with the selected observation. |
| Use touch and keyboard paths | A coordinate gesture is not the only way to operate the control; surrounding page scroll remains usable. |
| Change image or viewport size | The documented location stays attached to the intended object area without hiding the accessible list. |
| Export explicitly | A local JSON file is produced through the actual control, parses, and contains only applied reviews. Test that an unapplied draft does not appear. |
| Review the network and bytes | Export does not require sending a note elsewhere; inspect the downloaded fields for unintentional private information. |
| Change the sample object identifier and select another named region | The exported ID matches the new sample and edits remain attached to the intended region; focus remains usable. |

Use [Privacy](PRIVACY.md) for handling real object data and [Testing](TESTING.md) for browser and exact-revision evidence.
