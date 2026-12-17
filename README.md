# Wright

**Wright, the right design system.**

Wright is an open-source design system for product teams: a Figma kit, a code registry and a set of AI agent rules that ship together under one version.

- **Built on shadcn, not forked from it.** Wright is a [shadcn registry](https://ui.shadcn.com/docs/registry). You install Wright components with the shadcn CLI, and stock shadcn usage keeps working.
- **Base UI primitives.** Behaviour and accessibility come from [Base UI](https://base-ui.com). Wright does not use Radix.
- **Design rules your agents follow.** `AGENTS.md` and `ai/rules/` teach Claude Code, Codex, Cursor and Copilot how to use Wright tokens and components, so developers without design training still ship on-system UI.

> Status: **Alpha.** The repo is being set up. Follow the roadmap below.

## Repo layout

Wright is one repo with one folder per part. Each folder has a README saying what goes in it.

| Folder | What it holds | Status |
|---|---|---|
| [`AGENTS.md`](AGENTS.md), [`CLAUDE.md`](CLAUDE.md), [`ai/rules/`](ai/rules) | The rules AI coding tools follow when they build with Wright | In use |
| [`registry/`](registry) and [`registry.json`](registry.json) | Component source code (`base/`, `wright/`, `ai/`) and the index the shadcn CLI installs from | In use: theme, Accordion, Alert, Alert Dialog, Aspect Ratio, Avatar, Badge, Breadcrumb, Button, Button Group, Calendar, Card, Carousel, Chart, Checkbox, Collapsible, Combobox, Command, Comment, Context Menu, Data Table, Date Picker, Dialog, Drawer, Dropdown Menu, Empty, Featured Icon, Field, Hover Card, Input, Input Group, Input OTP, Item, Kbd, Label, Menubar, Native Select, Navigation Menu, Pagination, Popover, Progress, Radio Group, Resizable, Scroll Area, Select, Separator, Sheet, Sidebar, Skeleton, Slider, Spinner, Switch, Table, Tabs, Textarea, Toast, Toggle, Toggle Group, Tooltip |
| [`packages/tokens/`](packages/tokens) (`@wright-ui/tokens`) | The Figma variables exported as CSS variables and a Tailwind theme, light and dark | In use |
| [`packages/ai-rules/`](packages/ai-rules) (`@wright-ui/ai-rules`) | `AGENTS.md` and `ai/rules/` as an installable package | Ready for its first release (0.1.0) |
| [`apps/storybook/`](apps/storybook) | Internal review Storybook: every component, variant, size and state, light and dark. Every pull request gets a preview link and Chromatic visual tests | In use: every registry component |
| [`apps/docs/`](apps/docs) | The Wright website: foundations, principles and a design-system page for every component | In progress: foundations, Button |
| [`docs/`](docs) | Internal notes, such as the component gap audit | In use |

The repo uses [pnpm](https://pnpm.io) (Node 20 or later). To work on it:

```bash
pnpm install
pnpm registry:build   # checks registry.json
pnpm lint             # also: typecheck, registry:check, tokens:check (CI runs all of them)
pnpm storybook        # the review Storybook on http://localhost:6006
pnpm docs             # the website on http://localhost:3000
```

npm packages are published under the `@wright-ui` scope (`@wright` on npm belongs to someone else), with versions and changelogs from [Changesets](.changeset/README.md). Components install through the shadcn CLI, not npm.

## How it's layered

| Layer | What it holds | Changes when |
|---|---|---|
| Tokens | Colours, spacing, radius, type and motion as CSS variables + a Tailwind theme, exported from the Figma kit | Wright Figma variables change |
| Base | shadcn components on Base UI, kept close to upstream | shadcn ships an update |
| Wright | Wright variants (Button `brand` and brand colours, the Bevel and Skeuo shadows, Intent colours) and Wright-only components | Wright design changes |

## Roadmap

1. **Rules:** `AGENTS.md` and `ai/rules/` (in progress)
2. **Tokens:** Figma variables to CSS variables and Tailwind theme, light and dark
3. **Registry:** components installable with `npx shadcn add`, with Storybook and visual tests
4. **Automation:** weekly upstream shadcn diff, Renovate, versioned releases, an npm rules package
5. **Launch:** docs site and contributing guide

See [docs/component-gap-audit.md](docs/component-gap-audit.md) for what exists in Figma, in shadcn, and in both.

## Using the AI rules

Agents that read `AGENTS.md` (Codex, Cursor, Copilot and others) pick up the rules automatically. Claude Code reads `CLAUDE.md`, which imports `AGENTS.md`. To get updates without copying files, install [`@wright-ui/ai-rules`](packages/ai-rules) and import it from your `CLAUDE.md` or `AGENTS.md`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Licence

[MIT](LICENSE) © 2026 Ryan Kaungu
