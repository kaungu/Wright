# Wright

**Wright, the right design system.**

Wright is an open-source design system for product teams: a Figma kit, a code registry and a set of AI agent rules that ship together under one version.

- **Built on shadcn, not forked from it.** Wright is a [shadcn registry](https://ui.shadcn.com/docs/registry). You install Wright components with the shadcn CLI, and stock shadcn usage keeps working.
- **Base UI primitives.** Behaviour and accessibility come from [Base UI](https://base-ui.com). Wright does not use Radix.
- **Design rules your agents follow.** `AGENTS.md` and `ai/rules/` teach Claude Code, Codex, Cursor and Copilot how to use Wright tokens and components, so developers without design training still ship on-system UI.

> Status: **Alpha.** The repo is being set up. Follow the roadmap below.

## How it's layered

| Layer | What it holds | Changes when |
|---|---|---|
| Tokens | Colours, spacing, radius, type and motion as CSS variables + a Tailwind theme, exported from the Figma kit | Wright Figma variables change |
| Base | shadcn components on Base UI, kept close to upstream | shadcn ships an update |
| Wright | Wright variants (Button `brand`, skeuomorphic and flat styles, Intent colours) and Wright-only components | Wright design changes |

## Roadmap

1. **Rules:** `AGENTS.md` and `ai/rules/` (in progress)
2. **Tokens:** Figma variables to CSS variables and Tailwind theme, light and dark
3. **Registry:** components installable with `npx shadcn add`, with Storybook and visual tests
4. **Automation:** weekly upstream shadcn diff, Renovate, versioned releases, an npm rules package
5. **Launch:** docs site and contributing guide

See [docs/component-gap-audit.md](docs/component-gap-audit.md) for what exists in Figma, in shadcn, and in both.

## Using the AI rules

Agents that read `AGENTS.md` (Codex, Cursor, Copilot and others) pick up the rules automatically. Claude Code reads `CLAUDE.md`, which imports `AGENTS.md`. An npm package that installs these files into your project is planned.

## Licence

[MIT](LICENSE) © 2026 Ryan Kaungu
