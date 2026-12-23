# @wright-ui/tokens

## 0.2.0

### Minor Changes

- [#82](https://github.com/kaungu/Wright/pull/82) [`305c615`](https://github.com/kaungu/Wright/commit/305c615b6542642d94369c5fe836c84c177d5736) Thanks [@kaungu](https://github.com/kaungu)! - New yellow and purple brand colours, from kit v0.27.1. Yellow is a deep gold with a white label (`--brand-content` was near-black), and purple no longer reads as pink. Two new tokens, `--brand-highlight` and `--brand-highlight-end`, hold the light on the brand Button's face, so each brand colour can tint it. Projects that use the brand Button should also update it with `npx shadcn add kaungu/Wright/button`.

### Patch Changes

- [#85](https://github.com/kaungu/Wright/pull/85) [`0b1d067`](https://github.com/kaungu/Wright/commit/0b1d067e6f7a08533fd535c455c26ed3fa0faf30) Thanks [@kaungu](https://github.com/kaungu)! - The brand button, chart and effect colours are now hidden from the published Figma library (kit v0.27.6) and marked `hidden` in `tokens.json`. They stay public in code: every CSS variable and Tailwind colour, such as `bg-chart-1`, is the same. `ai/rules/figma.md` says which colours stay out of the library.

## 0.1.0

### Minor Changes

- [#49](https://github.com/kaungu/Wright/pull/49) [`531fda0`](https://github.com/kaungu/Wright/commit/531fda0c5a83a59e1811b098a3dad282cd7c2be3) Thanks [@kaungu](https://github.com/kaungu)! - First release on npm. `@wright-ui/tokens` has Wright's design tokens from the Figma kit as CSS variables (`tokens.css`), a Tailwind v4 theme (`theme.css`) and the raw export (`tokens.json`), light and dark. `@wright-ui/ai-rules` has Wright's agent rules (`AGENTS.md` and `ai/rules/`) for Claude Code, Codex, Cursor and Copilot.
