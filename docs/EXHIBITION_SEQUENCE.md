# Exhibition Sequence integration

Use Exhibition Sequence when a small, ordered set of exhibit objects is itself the artifact: for example, a visitor should see the folded lantern study before an open frame that explains how the paper was supported. A normal list remains preferable if no one needs to edit the order.

## Contents

- [Supply a meaningful list](#supply-a-meaningful-list)
- [Change the order](#change-the-order)
- [Use the committed sequence](#use-the-committed-sequence)
- [Verify the integration](#verify-the-integration)

## Supply a meaningful list

Prepare sample records that can be identified without position or artwork. Use stable identifiers and distinguishable titles. Two objects can share a title, so the surrounding application must not treat that title or a one-based display index as permanent identity. Keep the original order available if the host offers a separate reset function.

| Provide | Why it matters |
| --- | --- |
| Stable object identity | The same object must retain its metadata when it moves. |
| Short, distinguishable labels | A person should know which object a native command will move. |
| A sensible starting order | Describe the curatorial sequence before asking someone to change it. |
| Readable object artwork and alternatives | Pictures support recognition; choosing the correct object must not depend on them. |

## Change the order

Use **Move [title] up** or **Move [title] down** on the object that should move. For example, start with **Folded study → Frame study → Lattice study**, use the upward command on **Lattice study**, and confirm **Folded study → Lattice study → Frame study**. This path must not require a drag, and should be practical with keyboard, touch, or a switch input that can operate buttons.

Identify the object and direction through accessible names. A move needs one understandable status announcement, not a stream of transient positions. Make the first and last positions legible and prevent moves beyond the sequence. After a keyboard move, focus remains with the activated button on that record. At an endpoint the focused button may now report itself unavailable. The opposite move remains reachable, and the unavailable action must not change the order.

## Use the committed sequence

Assign the `.items` array on `<ll-exhibition-sequence>` to supply or replace records. Each record uses `id`, `title`, and optional `note`. Setting the array replaces the collection silently. Read the frozen `.value` snapshot for `items` and `order`; a successful native move emits `exhibitionsequencechange` with frozen `{items,order,movedId,from,to}`, with zero-based `from` and `to`.

```js
const sequence = document.querySelector('ll-exhibition-sequence');
sequence.items = [
  { id: 'folded', title: 'Folded study', note: 'Open the sequence here.' },
  { id: 'frame', title: 'Frame study' },
  { id: 'lattice', title: 'Lattice study' },
];
sequence.addEventListener('exhibitionsequencechange', ({ detail }) => {
  console.log(detail.movedId, detail.from, detail.to, detail.order);
});
```

Treat the accepted ordered set of object IDs as data. Numbered labels express that set; they do not define it. If the surrounding application previews a change, wait for the documented accepted result before saving, routing, or triggering another action. If order is stored, that persistence belongs to the host unless the component specifically documents it.

Do not replace the sequence element on every reorder without planning focus restoration. Render record labels as text, and use separate state for application-level permissions or editorial approval.

## Verify the integration

| Check | Assert |
| --- | --- |
| Move from middle in both directions | One object changes position, adjacent records remain present, and identity and metadata stay attached. |
| Reach both bounds | The first item cannot move upward and the last cannot move downward; a blocked action does not publish a false change. |
| Complete the task without pointer input | The same order is reachable through native buttons and keyboard. Confirm focus and a clear announcement. |
| Reorder rapidly | The final visible order reflects the last accepted action; there are no duplicate IDs or stale announcements. |
| Resize or reduce motion | Committed order and controls stay unchanged under reduced motion; long labels remain readable in a narrow layout. |
| Data changes from host | Missing records and replacement IDs do not leave an orphaned focus target or a stale order in the host readout. |

Use the [testing procedure](TESTING.md) for environment details. Label a manually checked announcement as distinct from automated role or DOM assertions.
