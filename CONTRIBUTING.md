# Contributing to Wright

Thanks for helping. Wright is a design system with three parts that ship together: a Figma kit, a component registry built on shadcn/ui and Base UI, and AI agent rules. A change usually touches more than one of them, so please read this first.

## Before you start

- **Open an issue first** for a new component, a new token or a change to a rule, so we can agree on it before you build.
- **Figma is the source of truth.** Components and tokens are designed in the [Wright UI Kit](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/%E2%9D%96-Wright-UI-Kit-%E2%80%94-Alpha) first, then built here.
- **Base UI only.** No Radix or other primitive libraries.
- **Keep shadcn names** for components and their parts, so Figma and code line up.
- **Follow the rules in [`AGENTS.md`](AGENTS.md) and [`ai/rules/`](ai/rules).** They apply to people as much as to AI tools.

## Where things go

See the [repo layout](README.md#repo-layout) in the README. Each folder has its own README saying what belongs in it.

## Setup

You need Node 20 or later and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm registry:build   # checks registry.json
```

## Pull requests

- One change per pull request, with a title that says what changes in plain words.
- Add a line to [CHANGELOG.md](CHANGELOG.md) for every change that ships: what changed in plain words, the Figma kit version it matches (if any) and a link to the pull request.
- Link the Figma node the change comes from.
- Add the matching label (sentence case: `Tokens`, `AI rules`, `Figma`, `Repo setup`).
- Check every interaction state in light and dark before asking for review (see [`ai/rules/qa.md`](ai/rules/qa.md)).

## Releases

Two npm packages are released: `@wright-ui/tokens` and `@wright-ui/ai-rules`. Versions and changelogs come from [Changesets](.changeset/README.md):

1. A pull request that changes what a package ships (the token files, `AGENTS.md`, `ai/rules/`) adds a changeset with `pnpm changeset`. The **Changeset** check asks for one; add the `No release` label to skip it.
2. On `main`, the **Release** workflow keeps a **Version packages** pull request open with the new versions and each package's `CHANGELOG.md`.
3. Merging that pull request publishes to npm through [npm trusted publishing](https://docs.npmjs.com/trusted-publishers) (no token stored anywhere) and creates a GitHub release per package. Only the maintainer merges it.

Wright stays 0.x until v1.0.0 at launch.

**First publish of a new package (maintainer, once).** npm only links a package to a workflow after it exists, so the first version is published by hand from a clone of `main`, with two-factor sign-in on:

```bash
npm login
cd packages/tokens && npm publish --access public && cd ../..
cd packages/ai-rules && npm publish --access public && cd ../..
# npm 11.15 or later: link each package to the release workflow
npm trust github @wright-ui/tokens --file release.yml --repo kaungu/Wright --allow-publish
npm trust github @wright-ui/ai-rules --file release.yml --repo kaungu/Wright --allow-publish
```

Every later version publishes from the workflow.

## Keeping the repo page current

When Wright's scope changes (a new layer, a new kind of component, a package published), update the repo's About description and topics on GitHub in the same release, so the repo page always says what Wright is today.

## Code of conduct

Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md).
