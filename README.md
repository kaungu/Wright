<div align="center">

<img src=".github/assets/wright-logo.png" width="172" alt="Wright logo: a white W on a blue glass tile">

<h3>Wright</h3>

<p>The right design system.</p>

Figma kit, tokens and [Base UI](https://base-ui.com) components that stay in sync, built on [shadcn/ui](https://ui.shadcn.com).<br>
`npx shadcn add` to install. [`AGENTS.md`](AGENTS.md) so Claude Code, Codex, Cursor and Copilot build on-system, not off-brand.

[![@wright-ui/tokens](https://img.shields.io/npm/v/@wright-ui/tokens?label=%40wright-ui%2Ftokens&color=brightgreen)](https://www.npmjs.com/package/@wright-ui/tokens)
[![@wright-ui/ai-rules](https://img.shields.io/npm/v/@wright-ui/ai-rules?label=%40wright-ui%2Fai-rules&color=225cf4)](https://www.npmjs.com/package/@wright-ui/ai-rules)
[![CI](https://img.shields.io/github/actions/workflow/status/kaungu/Wright/ci.yml?branch=main&label=CI)](https://github.com/kaungu/Wright/actions/workflows/ci.yml)
[![visual testing](https://img.shields.io/badge/visual%20testing-chromatic-FC521F?logo=chromatic&logoColor=white)](https://github.com/kaungu/Wright/actions/workflows/chromatic.yml)
[![licence](https://img.shields.io/badge/licence-MIT-yellow)](LICENSE)

**[Docs](https://docs-alpha-bay.vercel.app)** · [Install](https://docs-alpha-bay.vercel.app/get-started/installation) · [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md)

</div>

---

> [!NOTE]
> **Alpha.** Everything here works today. Releases stay on 0.x until v1.0.

## Table of contents

- [Using Wright](#using-wright)
  - [Add the theme with the shadcn CLI](#add-the-theme-with-the-shadcn-cli)
  - [Or install the tokens from npm](#or-install-the-tokens-from-npm)
  - [Use the tokens](#use-the-tokens)
  - [Add components](#add-components)
- [What's inside](#whats-inside)
- [Use it with AI agents](#use-it-with-ai-agents)
- [How it's built](#how-its-built)
- [Roadmap](#roadmap)
- [Working on the repo](#working-on-the-repo)
- [Contributing](#contributing)
- [Licence](#licence)

## Using Wright

Wright starts with its tokens: colour, spacing, radius, type and shadows from the Figma kit, in light and dark. Add them one of two ways.

### Add the theme with the shadcn CLI

In a project already set up for shadcn/ui and Tailwind v4:

```bash
npx shadcn@latest add kaungu/Wright/theme
```

This writes the light and dark variables and the Tailwind theme into your global CSS.

### Or install the tokens from npm

```bash
npm install @wright-ui/tokens
```

Then import them after Tailwind, in this order:

```css
@import "tailwindcss";
@import "@wright-ui/tokens/tokens.css";
@import "@wright-ui/tokens/theme.css";
```

### Use the tokens

Every token is a Tailwind class, so a page picks up the kit's values with no extra setup. Add `dark` to switch a page, or any section of it, to dark:

```html
<section class="dark rounded-xl border border-border bg-card p-6 text-card-foreground">
  <p class="text-label-sm text-content-brand">Wright</p>
  <p class="text-paragraph-md">Figma's variables, as Tailwind classes.</p>
</section>
```

Fonts, brand colours and the other modes are covered on the [installation page](https://docs-alpha-bay.vercel.app/get-started/installation) and in the [tokens README](packages/tokens).

### Add components

With the theme in place, add any component by name, for example `npx shadcn@latest add kaungu/Wright/dialog`. Each one copies its source into your project, ready to edit. The [docs](https://docs-alpha-bay.vercel.app) have a page for every component.

## What's inside

| Part | What it is |
|---|---|
| **Components** · [`registry/`](registry) | 58 components on Base UI, installed with the shadcn CLI |
| **Tokens** · [`packages/tokens/`](packages/tokens) | The Figma variables as CSS variables and a Tailwind theme, light and dark |
| **AI rules** · [`AGENTS.md`](AGENTS.md), [`ai/rules/`](ai/rules) | What coding agents follow to build on-system UI |
| **Docs site** · [`apps/docs/`](apps/docs) | Foundations, principles and a page for every component, [live here](https://docs-alpha-bay.vercel.app) |
| **Storybook** · [`apps/storybook/`](apps/storybook) | Internal review of every variant and state, light and dark, with Chromatic visual tests on every pull request |

<details>
<summary><b>All 58 components</b></summary>

<br>

Accordion · Alert · Alert Dialog · Aspect Ratio · Avatar · Badge · Breadcrumb · Button · Button Group · Calendar · Card · Carousel · Chart · Checkbox · Collapsible · Combobox · Command · Comment · Context Menu · Data Table · Date Picker · Dialog · Drawer · Dropdown Menu · Empty · Featured Icon · Field · Hover Card · Input · Input Group · Input OTP · Item · Kbd · Label · Menubar · Native Select · Navigation Menu · Pagination · Popover · Progress · Radio Group · Resizable · Scroll Area · Select · Separator · Sheet · Sidebar · Skeleton · Slider · Spinner · Switch · Table · Tabs · Textarea · Toast · Toggle · Toggle Group · Tooltip

</details>

## Use it with AI agents

Agents that read `AGENTS.md` (Codex, Cursor, Copilot and others) pick up the rules on their own. Claude Code reads `CLAUDE.md`, which imports `AGENTS.md`.

In your own project, install the rules so updates arrive with each release:

```bash
npm install --save-dev @wright-ui/ai-rules
```

Then add this line to your `CLAUDE.md`:

```md
@node_modules/@wright-ui/ai-rules/AGENTS.md
```

Setup for other agents is in the [package README](packages/ai-rules).

## How it's built

Wright has three layers, each with its own reason to change.

| Layer | What it holds | Changes when |
|---|---|---|
| **Tokens** | Colour, spacing, radius, type and motion, exported from the Figma kit | The Figma variables change |
| **Base** | shadcn components on Base UI, kept close to upstream | shadcn ships an update |
| **Wright** | Wright variants (brand colours, Bevel and Skeuo shadows, Intent colours) and Wright-only components | Wright's design changes |

## Roadmap

- [x] **Rules:** `AGENTS.md` and `ai/rules/`
- [x] **Tokens:** Figma variables to CSS variables and a Tailwind theme
- [x] **Registry:** components installable with the shadcn CLI, with Storybook and Chromatic visual tests
- [x] **Automation:** CI, weekly shadcn upstream check, Renovate, Changesets releases, 0.1.0 on npm
- [x] **Docs site:** live at [docs-alpha-bay.vercel.app](https://docs-alpha-bay.vercel.app), plus a contributing guide
- [ ] **Chat:** the last kit component to bring into the registry
- [ ] **Launch:** v1.0.0 on 11 January 2027

[docs/component-gap-audit.md](docs/component-gap-audit.md) compares what's in Figma, in shadcn, and in both.

## Working on the repo

Wright is one pnpm repo (Node 20 or later). Each folder's README says what belongs in it.

```bash
pnpm install
pnpm registry:build   # checks registry.json
pnpm lint             # also: typecheck, registry:check, tokens:check (CI runs all of them)
pnpm storybook        # the review Storybook on http://localhost:6006
pnpm docs             # the website on http://localhost:3000
```

npm packages use the `@wright-ui` scope (`@wright` on npm belongs to someone else), with versions and changelogs from [Changesets](.changeset/README.md). Components install through the shadcn CLI, not npm.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Licence

[MIT](LICENSE) © 2026 Ryan Kaungu
