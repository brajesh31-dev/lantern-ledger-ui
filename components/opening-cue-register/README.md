# Opening Cue Register

A manual run-of-show control. Issue the next cue, hold the current cue, resume without advancing, and finish only after confirming the last cue. [Open the demo](demo.html). It never sends commands to equipment, schedules actions, plays audio, or uploads data.

## Embed

Import `index.js` and mount `<ll-opening-cue-register></ll-opening-cue-register>`. Assign `.cues` to replace the fictional default cues. Each cue uses a unique stable `id`, a `title`, and an optional `instruction`. Input order is cue order. Text is rendered literally.

## State and events

`.value` contains `phase`, zero-based `index` (−1 at standby), and the active cue if any. It is immutable. `openingcuechange` bubbles and crosses the shadow boundary; its immutable detail contains the action and new state. A hold disables Go and leaves the active cue in place. Resuming restores the live mode without issuing a cue. Reset returns to standby and focuses Go. After Finish, focus moves to Reset.

Assigning new cues clears the prior run silently. An empty list stays in standby and cannot advance. Under reduced motion the paper card appears at its final position without animated movement.
