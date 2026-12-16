# Start a Lantern Ledger project

[Use this GitHub template](https://github.com/brajesh31-dev/lantern-ledger-ui/generate), or take the published starter archive from [GitHub Releases](https://github.com/brajesh31-dev/lantern-ledger-ui/releases). The template is the project source; a component package is the lightweight alternative when you only need one control. Neither method requires publishing to the public npm registry.

## Contents

- [Run the starter](#run-the-starter)
- [Make it yours](#make-it-yours)
- [Verify before deploying](#verify-before-deploying)

## Run the starter

Use the Node version in [`.node-version`](.node-version). In the generated repository or extracted archive:

```sh
npm ci --ignore-scripts
npm test
npm run build
npm run serve
```

The build assembles the static gallery. Open the local URL printed by the server, try the [exhibition desk example](examples/exhibition-desk/index.html), then open several component demos rather than checking only the landing page. The original gallery is also readable without a registry token; package access and a source copy serve different purposes.

## Make it yours

Choose the components your project actually needs. Keep their accessible names, event contracts, and reduced-motion behavior unless you are intentionally making a breaking change. Replace the fictional catalogue content, public metadata, canonical URLs, images, contact addresses, and branding. Rename repository and package scopes before distributing derivatives. Preserve license and notice text where required.

The workflows are scoped to Lantern Ledger and must not publish under someone else's name. Replace release ownership, registry target, Pages URLs, and permissions in your own repository before enabling publication. Do not include tokens in tracked files, screenshots, or build output.

## Verify before deploying

Check [browser support](docs/BROWSER_SUPPORT.md), run the [test plan](docs/TESTING.md), confirm keyboard and narrow viewport behavior, and run the local link and staged gallery checks. Inspect the larger [release verification guide](docs/RELEASE.md) before publishing packages. An unchanged gallery timestamp or a green test for a different SHA is not evidence for your final build.
