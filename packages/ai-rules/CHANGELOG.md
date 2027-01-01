# @wright-ui/ai-rules

## 0.6.0

### Minor Changes

- [#106](https://github.com/kaungu/Wright/pull/106) [`c1a46f5`](https://github.com/kaungu/Wright/commit/c1a46f58ce493dd026787ff926eecdedf278d85c) Thanks [@kaungu](https://github.com/kaungu)! - Typography: one weight per role, with no exceptions. Labels have no bold version any more, and a style group never gets a second weight or a "Strong" sibling. Matches kit v0.34.0.

## 0.5.0

### Minor Changes

- [#100](https://github.com/kaungu/Wright/pull/100) [`4ae042e`](https://github.com/kaungu/Wright/commit/4ae042ee03d2a093e5180951550e84bd28785ee7) Thanks [@kaungu](https://github.com/kaungu)! - The typography rules name Host Grotesk as the text font, in place of Satoshi. The rule about Satoshi Bold being 701 in Figma is gone: Bold is 700 in both, and Paragraph is 400. Two notes for Figma scripts are new, on refreshing text inside instances and on weights that aren't one of the font's named styles.

### Patch Changes

- [#101](https://github.com/kaungu/Wright/pull/101) [`d58a51a`](https://github.com/kaungu/Wright/commit/d58a51a02ada571076fe4f71d9d92d193f637c59) Thanks [@kaungu](https://github.com/kaungu)! - Figma rules: a changelog entry shows its pull requests in their own row, with a status icon (open, merged or closed) and an underlined link, instead of a "Code: kaungu/Wright PR #n" bullet.

## 0.4.0

### Minor Changes

- [#96](https://github.com/kaungu/Wright/pull/96) [`2d397b9`](https://github.com/kaungu/Wright/commit/2d397b921e6958349f8c32790f48592e4a0bf5bf) Thanks [@kaungu](https://github.com/kaungu)! - When to use the AI elements (Chat, AIMessage, PromptInput, Reasoning, Tool, Sources …) and when to use Message, Bubble and Marker.

- [#94](https://github.com/kaungu/Wright/pull/94) [`1174dfb`](https://github.com/kaungu/Wright/commit/1174dfb94ba374bee36cc9eb7bc723e793c87773) Thanks [@kaungu](https://github.com/kaungu)! - Flat and Fancy are separate components: `Button` is flat, `FancyButton` is the raised one that used to be called Button. Also: destructive stays solid red, and other components use Wright's button instead of a new button part. And when to use Banner, Fancy banner or Alert.

### Patch Changes

- [#95](https://github.com/kaungu/Wright/pull/95) [`11c4a3e`](https://github.com/kaungu/Wright/commit/11c4a3ef2a3b65db0ef012f68ac464957ae739f9) Thanks [@kaungu](https://github.com/kaungu)! - Tooltip's `anchor` and `collisionBoundary` are listed as Wright additions, and icon-only tabs always carry their name in `aria-label` and a Tooltip.

## 0.3.0

### Minor Changes

- [#89](https://github.com/kaungu/Wright/pull/89) [`5941638`](https://github.com/kaungu/Wright/commit/594163840473bee1c9a08bf3b61e382d05f14b49) Thanks [@kaungu](https://github.com/kaungu)! - `ai/rules/tokens.md` now says which motion token to use where, how reduced motion works, and which timings belong to a single component. It replaces the note about interim `--motion-*` variables.

### Patch Changes

- [#87](https://github.com/kaungu/Wright/pull/87) [`a8c7d46`](https://github.com/kaungu/Wright/commit/a8c7d46a74ef234ead82ebdcbe29619aa85e43d6) Thanks [@kaungu](https://github.com/kaungu)! - Figma rule: page covers link to the Wright docs site (View docs) and to the component's shadcn page (shadcn/ui in the Source line).

- [#86](https://github.com/kaungu/Wright/pull/86) [`183a01f`](https://github.com/kaungu/Wright/commit/183a01f1def57be9a8cac77f9aa5757c25f5fec7) Thanks [@kaungu](https://github.com/kaungu)! - `ai/rules/components.md` lists what Wright adds to shadcn's components (Popover `anchor`, Select `size="xs"`, Separator `label`), and `ai/rules/tokens.md` says when to use the brand ramp instead of a role.

## 0.2.1

### Patch Changes

- [#84](https://github.com/kaungu/Wright/pull/84) [`d2be522`](https://github.com/kaungu/Wright/commit/d2be5223289fc2e03c42afcda8ac3cfa4cbfdd6c) Thanks [@kaungu](https://github.com/kaungu)! - Figma rule: master components sit in a dashed purple frame (Figma's own component purple, #9747FF) instead of the grey border token.

- [#85](https://github.com/kaungu/Wright/pull/85) [`0b1d067`](https://github.com/kaungu/Wright/commit/0b1d067e6f7a08533fd535c455c26ed3fa0faf30) Thanks [@kaungu](https://github.com/kaungu)! - The brand button, chart and effect colours are now hidden from the published Figma library (kit v0.27.6) and marked `hidden` in `tokens.json`. They stay public in code: every CSS variable and Tailwind colour, such as `bg-chart-1`, is the same. `ai/rules/figma.md` says which colours stay out of the library.

- [#82](https://github.com/kaungu/Wright/pull/82) [`305c615`](https://github.com/kaungu/Wright/commit/305c615b6542642d94369c5fe836c84c177d5736) Thanks [@kaungu](https://github.com/kaungu)! - Every brand colour carries a white label, yellow included, and a new brand colour mode sets all ten brand tokens, including the new `highlight` and `highlight-end`. Added to `ai/rules/figma.md` and `ai/rules/components.md`.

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
