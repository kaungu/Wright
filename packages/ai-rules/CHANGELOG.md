# @wright-ui/ai-rules

## 0.2.0

### Minor Changes

- [#67](https://github.com/kaungu/Wright/pull/67) [`23a2691`](https://github.com/kaungu/Wright/commit/23a2691cf27e456f31e5f00e8a14576f007d0e09) Thanks [@kaungu](https://github.com/kaungu)! - Figma page structure is now a written rule: every component page uses the ten doc-kit frames (Cover, Changelog, Components, Overview, Configuration, Color, Structure, Accessibility, Guidelines, Explorations), and explorations live in the Explorations frame. Changelog types now include Shipped. Added to `ai/rules/figma.md` and the QA checklist.

- [#64](https://github.com/kaungu/Wright/pull/64) [`4f106a3`](https://github.com/kaungu/Wright/commit/4f106a3fec956d0a4895d0e6fcf513ee662a36e9) Thanks [@kaungu](https://github.com/kaungu)! - Agents that ask the design owner to publish the Figma library now give a ready-to-paste description of changes for the publish dialog: the kit version first, then one short line per change. Added to `ai/rules/figma.md` and the QA checklist in `ai/rules/qa.md`.

- [#71](https://github.com/kaungu/Wright/pull/71) [`f91cb38`](https://github.com/kaungu/Wright/commit/f91cb38a76b08beaee40e4e822096a06737be5a1) Thanks [@kaungu](https://github.com/kaungu)! - The Figma kit rules are now complete here, so every project that uses Wright gets the same ones: changelog entries and release groups, versioning, labelled variant grids, designer-first descriptions, exposed nested instances, slots, showcase cards and the brand colour mode. Lessons from scripting Figma have their own file, `ai/rules/figma-plugin-api.md`.

### Patch Changes

- [#70](https://github.com/kaungu/Wright/pull/70) [`770a069`](https://github.com/kaungu/Wright/commit/770a069a6344dc166ab87a6fc9103bcf1ded0fa4) Thanks [@kaungu](https://github.com/kaungu)! - Satoshi Bold is 701 in Figma and 700 in code: Figma draws exactly 700 as Black, because the font file names its Black master "Bold". Added to `ai/rules/typography.md`.

## 0.1.0

### Minor Changes

- [#49](https://github.com/kaungu/Wright/pull/49) [`531fda0`](https://github.com/kaungu/Wright/commit/531fda0c5a83a59e1811b098a3dad282cd7c2be3) Thanks [@kaungu](https://github.com/kaungu)! - First release on npm. `@wright-ui/tokens` has Wright's design tokens from the Figma kit as CSS variables (`tokens.css`), a Tailwind v4 theme (`theme.css`) and the raw export (`tokens.json`), light and dark. `@wright-ui/ai-rules` has Wright's agent rules (`AGENTS.md` and `ai/rules/`) for Claude Code, Codex, Cursor and Copilot.
