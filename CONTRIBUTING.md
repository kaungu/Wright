# Contributing to Wright

Thanks for helping. Wright is a design system with three parts that ship together: a Figma kit, a component registry built on shadcn/ui and Base UI, and AI agent rules. A change usually touches more than one of them, so please read this first.

## Before you start

- **Open an issue first** for a new component, a new token or a change to a rule, so we can agree on it before you build.
- **Figma is the source of truth.** Components and tokens are designed in the [Wright UI Kit](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/%E2%9D%96-Wright-UI-Kit-%E2%80%94-Alpha) first, then built here.
- **Base UI only.** No Radix or other primitive libraries.
- **Keep shadcn names** for components and their parts, so Figma and code line up.
- **Follow the rules in [`AGENTS.md`](AGENTS.md) and [`ai/rules/`](ai/rules).** They apply to people as much as to AI tools.

## Where things go

See the [repo layout](README.md#working-on-the-repo) in the README. Each folder has its own README saying what belongs in it.

## Setup

You need Node 20 or later and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm registry:build   # checks registry.json
```

Before you open a pull request, run the same checks CI runs:

```bash
pnpm lint             # ESLint: correctness, React hooks and accessibility
pnpm typecheck        # Storybook and the website
pnpm registry:check   # every item's files, dependencies and stories line up
pnpm tokens:check     # packages/tokens wasn't edited by hand
```

CI runs these, then builds Storybook and the website, on every pull request. The **CI** check has to pass before a pull request can merge.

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

## shadcn changes

Wright's components start as copies of shadcn's Base UI (Vega) components. Every copied file says where it came from in its header:

```ts
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/select.tsx, with the
//   cn-select-* classes from apps/v4/registry/styles/style-vega.css written in.
```

Every Wednesday at 10 AM Nairobi time the **shadcn upstream** workflow compares those files (and the component's block of `style-vega.css`) with shadcn's `main` and keeps one open issue, labelled `Upstream`, listing what changed and any new shadcn components. To take a change: port what applies into the Wright file, keep Wright's own changes, and update the header's commit in the same pull request. The next run stops listing it. Run the check yourself with `node scripts/shadcn-upstream.mjs`.

## Dependency updates

[Renovate](https://docs.renovatebot.com) opens dependency pull requests once a week, on Wednesday from 10 AM Nairobi time, labelled `Dependencies`, with related packages grouped: Base UI, React, Tailwind, Storybook, Next.js and MDX, TanStack, the UI libraries the components import, and tooling. A release has to be 3 days old before it's proposed. Versions stay exact, a lockfile refresh comes on the first of each month, and nothing merges on its own: CI and Chromatic run on each one, then a maintainer merges. They get no Vercel preview, to save storage. The **Dependency updates** issue lists everything pending. Settings live in [`renovate.json`](renovate.json).

## Keeping the repo page current

When Wright's scope changes (a new layer, a new kind of component, a package published), update the repo's About description and topics on GitHub in the same release, so the repo page always says what Wright is today.

## Code of conduct

Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md).
