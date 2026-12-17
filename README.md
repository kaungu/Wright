# Wright

**Wright, the right design system.**

Figma kit, tokens and [Base UI](https://base-ui.com) components that stay in sync, built on [shadcn/ui](https://ui.shadcn.com).

`npx shadcn add` to install. [`AGENTS.md`](AGENTS.md) so Claude Code, Codex, Cursor and Copilot build on-system, not off-brand.

[![@wright-ui/tokens](https://img.shields.io/npm/v/@wright-ui/tokens?label=%40wright-ui%2Ftokens&color=0a0a0a)](https://www.npmjs.com/package/@wright-ui/tokens)
[![@wright-ui/ai-rules](https://img.shields.io/npm/v/@wright-ui/ai-rules?label=%40wright-ui%2Fai-rules&color=0a0a0a)](https://www.npmjs.com/package/@wright-ui/ai-rules)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-0a0a0a)](LICENSE)

**[Docs](https://docs-alpha-bay.vercel.app)** · [Install](https://docs-alpha-bay.vercel.app/get-started/installation) · [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md)

> **Alpha.** Everything below works today. Releases stay on 0.x until v1.0.

## Quick start

In a project set up for shadcn/ui, add the theme, then any component:

```bash
npx shadcn@latest add kaungu/Wright/theme
npx shadcn@latest add kaungu/Wright/button
```

The full guide, with fonts, dark mode and brand colours, is on the [installation page](https://docs-alpha-bay.vercel.app/get-started/installation).

## What's inside

| Part | What it is |
|---|---|
| **Components** · [`registry/`](registry) | 58 components on Base UI, installed with the shadcn CLI |
| **Tokens** · [`packages/tokens/`](packages/tokens) | The Figma variables as CSS variables and a Tailwind theme, light and dark. On npm as `@wright-ui/tokens` |
| **AI rules** · [`AGENTS.md`](AGENTS.md), [`ai/rules/`](ai/rules) | What Claude Code, Codex, Cursor and Copilot follow to build on-system UI. On npm as `@wright-ui/ai-rules` |
| **Docs site** · [`apps/docs/`](apps/docs) | Foundations, principles and a page for every component, [live here](https://docs-alpha-bay.vercel.app) |
| **Storybook** · [`apps/storybook/`](apps/storybook) | Internal review: every variant and state, light and dark, with a preview link and Chromatic visual tests on every pull request |

<details>
<summary><b>All 58 components</b></summary>

<br>

Accordion · Alert · Alert Dialog · Aspect Ratio · Avatar · Badge · Breadcrumb · Button · Button Group · Calendar · Card · Carousel · Chart · Checkbox · Collapsible · Combobox · Command · Comment · Context Menu · Data Table · Date Picker · Dialog · Drawer · Dropdown Menu · Empty · Featured Icon · Field · Hover Card · Input · Input Group · Input OTP · Item · Kbd · Label · Menubar · Native Select · Navigation Menu · Pagination · Popover · Progress · Radio Group · Resizable · Scroll Area · Select · Separator · Sheet · Sidebar · Skeleton · Slider · Spinner · Switch · Table · Tabs · Textarea · Toast · Toggle · Toggle Group · Tooltip

</details>

## How it's layered

| Layer | What it holds | Changes when |
|---|---|---|
| Tokens | Colours, spacing, radius, type and motion as CSS variables + a Tailwind theme, exported from the Figma kit | Wright Figma variables change |
| Base | shadcn components on Base UI, kept close to upstream | shadcn ships an update |
| Wright | Wright variants (Button `brand` and brand colours, the Bevel and Skeuo shadows, Intent colours) and Wright-only components | Wright design changes |

## Roadmap

- [x] **Rules:** `AGENTS.md` and `ai/rules/`
- [x] **Tokens:** Figma variables to CSS variables and a Tailwind theme, light and dark
- [x] **Registry:** every component installable with the shadcn CLI, with Storybook and visual tests
- [x] **Automation:** weekly upstream shadcn check, Renovate, versioned releases, npm packages
- [x] **Docs site** and contributing guide
- [ ] **Launch:** v1.0.0

See [docs/component-gap-audit.md](docs/component-gap-audit.md) for what exists in Figma, in shadcn, and in both.

## Using the AI rules

Agents that read `AGENTS.md` (Codex, Cursor, Copilot and others) pick up the rules automatically. Claude Code reads `CLAUDE.md`, which imports `AGENTS.md`. To get updates without copying files, install [`@wright-ui/ai-rules`](packages/ai-rules) and import it from your `CLAUDE.md` or `AGENTS.md`.

## Working on the repo

Wright is one pnpm repo (Node 20 or later), and each folder's README says what belongs in it.

```bash
pnpm install
pnpm registry:build   # checks registry.json
pnpm lint             # also: typecheck, registry:check, tokens:check (CI runs all of them)
pnpm storybook        # the review Storybook on http://localhost:6006
pnpm docs             # the website on http://localhost:3000
```

npm packages are published under the `@wright-ui` scope (`@wright` on npm belongs to someone else), with versions and changelogs from [Changesets](.changeset/README.md). Components install through the shadcn CLI, not npm.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Licence

[MIT](LICENSE) © 2026 Ryan Kaungu
