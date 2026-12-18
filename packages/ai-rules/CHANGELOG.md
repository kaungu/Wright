# @wright-ui/ai-rules

## 0.2.0

### Minor Changes

- [#64](https://github.com/kaungu/Wright/pull/64) [`4f106a3`](https://github.com/kaungu/Wright/commit/4f106a3fec956d0a4895d0e6fcf513ee662a36e9) Thanks [@kaungu](https://github.com/kaungu)! - Agents that ask the design owner to publish the Figma library now give a ready-to-paste description of changes for the publish dialog: the kit version first, then one short line per change. Added to `ai/rules/figma.md` and the QA checklist in `ai/rules/qa.md`.

## 0.1.0

### Minor Changes

- [#49](https://github.com/kaungu/Wright/pull/49) [`531fda0`](https://github.com/kaungu/Wright/commit/531fda0c5a83a59e1811b098a3dad282cd7c2be3) Thanks [@kaungu](https://github.com/kaungu)! - First release on npm. `@wright-ui/tokens` has Wright's design tokens from the Figma kit as CSS variables (`tokens.css`), a Tailwind v4 theme (`theme.css`) and the raw export (`tokens.json`), light and dark. `@wright-ui/ai-rules` has Wright's agent rules (`AGENTS.md` and `ai/rules/`) for Claude Code, Codex, Cursor and Copilot.
