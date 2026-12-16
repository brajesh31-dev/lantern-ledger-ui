# Release verification

A repository, static site, independent component package, and template are different deliverables. Report only the exact revision, version, and channels that passed their checks.

## Contents

- [Prepare a candidate](#prepare-a-candidate)
- [Verify independent channels](#verify-independent-channels)
- [Handle a failed release gate](#handle-a-failed-release-gate)

## Prepare a candidate

Record source SHA, component and proposed version, intended audience, and authorized channel. Do not reuse a published tag, mix unrelated workspace files into an archive, or assume the gallery version is a component version. Check the declared unit and browser tests, documentation links, source/license scope, and static output. Inspect the configured code, dependency, secret, and malware results on the matching source revision.

Review repository issues, PRs, and dependency changes. A clean completion should leave only `main` after preserving any unique work. Report an unresolved or unavailable gate rather than treating a different workflow's green check as a substitute.

## Verify independent channels

| Channel | Evidence required |
| --- | --- |
| Pages | Exact intended SHA or demonstrated equivalent build evidence, working gallery and direct demo, loaded art, and a real filter/inspect/dismiss sequence |
| GitHub Release | Immutable version tag, actual downloaded installation asset, matching checksum, and clean local consumer test |
| GitHub Packages | Exact scoped name and version, correct registry, matching archive integrity, and a clean install plus import |
| Final template | Fully verified project scope, intended timing, fresh independent copy, and archive checksum if a template archive is provided |

When packaging, check the candidate file list with `npm pack --dry-run --json` in the component directory. Verify the real archive separately and install it from an empty consumer, not through a workspace symlink. Keep original-work licensing and all notices required for separately licensed materials. Treat tests, unrelated runtime files, credentials, and preview-only art as outside the install boundary unless an intentionally declared package file needs them.

Do not publish to public npmjs.com as part of this workflow. Do not advertise a registry or download command that has not been verified. A static deploy and a published archive are independent facts.

## Handle a failed release gate

Name the actual failed check, source revision, and affected channel. Preserve evidence for unaffected channels. Correct the smallest reversible cause and rerun the relevant gate. If published bytes need to change, release a new version rather than overwriting an old tag or asset. See [Testing](TESTING.md) and [Template guide](../TEMPLATE.md).
