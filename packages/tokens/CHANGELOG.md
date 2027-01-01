# @wright-ui/tokens

## 0.7.0

### Minor Changes

- [#106](https://github.com/kaungu/Wright/pull/106) [`c1a46f5`](https://github.com/kaungu/Wright/commit/c1a46f58ce493dd026787ff926eecdedf278d85c) Thanks [@kaungu](https://github.com/kaungu)! - **Removed: the bold labels.** `text-label-lg-strong`, `text-label-md-strong`, `text-label-sm-strong`, `text-label-xs-strong` and `--font-weight-label-strong` are gone. A label has one weight, 500. Before you update, change each class to the one without `-strong` (`text-label-sm-strong` becomes `text-label-sm`): sizes and line heights are the same. Until you do, that text loses its size and weight. No other value changed. Matches kit v0.34.0.

## 0.6.0

### Minor Changes

- [#104](https://github.com/kaungu/Wright/pull/104) [`30b6705`](https://github.com/kaungu/Wright/commit/30b670526871feaffa86394c4e537b7734b3bf4d) Thanks [@kaungu](https://github.com/kaungu)! - New tokens for the Fancy button's glow: `--sheen-primary-fade`, `--sheen-brand-fade` and `--brand-sheen-fade`. Each is its sheen's start colour at 0%, so the glow fades out without a grey edge. No other value changed. Matches kit v0.33.3.

## 0.5.0

### Minor Changes

- [#100](https://github.com/kaungu/Wright/pull/100) [`4ae042e`](https://github.com/kaungu/Wright/commit/4ae042ee03d2a093e5180951550e84bd28785ee7) Thanks [@kaungu](https://github.com/kaungu)! - The text font is Host Grotesk, in place of Satoshi. Load Host Grotesk (free on Google Fonts) and set `--font-host-grotesk` in place of `--font-satoshi`; until then text shows in the system font. Paragraph text is 400, down from 440; sizes and line heights are the same. Matches kit v0.33.0.

## 0.4.0

### Minor Changes

- [#94](https://github.com/kaungu/Wright/pull/94) [`1174dfb`](https://github.com/kaungu/Wright/commit/1174dfb94ba374bee36cc9eb7bc723e793c87773) Thanks [@kaungu](https://github.com/kaungu)! - New tokens for the flat Button and the Fancy banner: `--brand-solid` (a flat fill for each brand colour, with white text at 4.7:1 or more), `--overlay-hover-solid` and the `shadow-fancy-raised` utility. No other value changed.

## 0.3.0

### Minor Changes

- [#86](https://github.com/kaungu/Wright/pull/86) [`183a01f`](https://github.com/kaungu/Wright/commit/183a01f1def57be9a8cac77f9aa5757c25f5fec7) Thanks [@kaungu](https://github.com/kaungu)! - The brand ramp is now part of the Tailwind theme: `bg-brand-50` to `bg-brand-950`, and the same for text, borders and gradients. Projects that registered `--color-brand-*` in their own `@theme` can delete those lines.

- [#89](https://github.com/kaungu/Wright/pull/89) [`5941638`](https://github.com/kaungu/Wright/commit/594163840473bee1c9a08bf3b61e382d05f14b49) Thanks [@kaungu](https://github.com/kaungu)! - Motion tokens: five durations (`--motion-duration-quick` 100ms to `--motion-duration-slower` 450ms), three curves (`--motion-ease-popup`, `-glide`, `-fade`), and `--motion-slide` and `--motion-zoom`. The values are shadcn's timings. In Tailwind they are `duration-quick` to `duration-slower` and `ease-popup`, `ease-glide`, `ease-fade`. Under `prefers-reduced-motion` the longer durations drop to 150ms and the slide and zoom go away. Existing variables don't change.

### Patch Changes

- [#88](https://github.com/kaungu/Wright/pull/88) [`f157fc4`](https://github.com/kaungu/Wright/commit/f157fc476049f11c9850103a6fb43b106f09567c) Thanks [@kaungu](https://github.com/kaungu)! - Text falls back to the system font (`system-ui`, then `sans-serif`) when Satoshi isn't loaded, and numbers fall back to the system's monospace font. Before, both dropped to the browser's default serif (Times).

## 0.2.0

### Minor Changes

- [#82](https://github.com/kaungu/Wright/pull/82) [`305c615`](https://github.com/kaungu/Wright/commit/305c615b6542642d94369c5fe836c84c177d5736) Thanks [@kaungu](https://github.com/kaungu)! - New yellow and purple brand colours, from kit v0.27.1. Yellow is a deep gold with a white label (`--brand-content` was near-black), and purple no longer reads as pink. Two new tokens, `--brand-highlight` and `--brand-highlight-end`, hold the light on the brand Button's face, so each brand colour can tint it. Projects that use the brand Button should also update it with `npx shadcn add kaungu/Wright/button`.

### Patch Changes

- [#85](https://github.com/kaungu/Wright/pull/85) [`0b1d067`](https://github.com/kaungu/Wright/commit/0b1d067e6f7a08533fd535c455c26ed3fa0faf30) Thanks [@kaungu](https://github.com/kaungu)! - The brand button, chart and effect colours are now hidden from the published Figma library (kit v0.27.6) and marked `hidden` in `tokens.json`. They stay public in code: every CSS variable and Tailwind colour, such as `bg-chart-1`, is the same. `ai/rules/figma.md` says which colours stay out of the library.

## 0.1.0

### Minor Changes

- [#49](https://github.com/kaungu/Wright/pull/49) [`531fda0`](https://github.com/kaungu/Wright/commit/531fda0c5a83a59e1811b098a3dad282cd7c2be3) Thanks [@kaungu](https://github.com/kaungu)! - First release on npm. `@wright-ui/tokens` has Wright's design tokens from the Figma kit as CSS variables (`tokens.css`), a Tailwind v4 theme (`theme.css`) and the raw export (`tokens.json`), light and dark. `@wright-ui/ai-rules` has Wright's agent rules (`AGENTS.md` and `ai/rules/`) for Claude Code, Codex, Cursor and Copilot.
