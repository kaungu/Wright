# Tokens (`@wright-ui/tokens`)

Wright's design tokens, exported from the Figma kit as code, in light and dark. Figma is the source of truth: everything in this folder is generated from it, so never edit these files by hand.

| File | What it is |
|---|---|
| `tokens.json` | The raw export from Figma, one token per line, so every change shows up clearly in a pull request |
| `tokens.css` | The tokens as CSS variables: light in `:root`, dark in `.dark`, plus the mode switches and the reduced motion values below |
| `theme.css` | The Tailwind v4 theme, so classes like `bg-background`, `text-content-brand`, `bg-brand-500`, `rounded-xl`, `text-label-sm`, `shadow-bevel-primary` and `duration-quick` give the Wright value |
| `REPORT.md` | What the build had to decide, and any value that breaks the multiples-of-4 rule. Read it after every export |
| `registry.json` item `theme` (repo root) | The same tokens as a shadcn theme, for `npx shadcn add` |

Published to npm as `@wright-ui/tokens` from 0.1.0 (`npm install @wright-ui/tokens`). Each release is listed in this package's `CHANGELOG.md`; Wright stays 0.x until v1.0.

## Using the tokens in a project

**With the shadcn CLI** (projects already set up with shadcn and Tailwind v4):

```bash
npx shadcn add kaungu/Wright/theme
```

This writes the light and dark variables and the Tailwind theme into your global CSS.

**Or import the files** (after `tailwindcss`, in this order):

```css
@import "tailwindcss";
@import "@wright-ui/tokens/tokens.css";
@import "@wright-ui/tokens/theme.css";
```

### Fonts

Wright uses [Host Grotesk](https://fonts.google.com/specimen/Host+Grotesk) for text and Geist Mono for numbers. Both are free on Google Fonts. The tokens point at `--font-host-grotesk` and `--font-geist-mono`, so the project loads the fonts and sets those two variables (for example with `next/font`). Load them with `font-display: swap`: text then shows straight away in the system font (`system-ui`, then `sans-serif`) and changes to Host Grotesk once it arrives. Numbers do the same with the system's monospace font.

### Light and dark

Add the `dark` class to `<html>` (or to any section) for dark. A `.dark` section inside a light page works too.

### Modes

Some Figma collections have modes. In code, each mode is an attribute you put on an element; everything inside it picks up that mode. The first value is the default, so you only add the attribute to change it.

| Figma collection | Attribute | Values |
|---|---|---|
| 5. Intent | `data-intent` | `neutral`, `brand`, `success`, `warning`, `danger` |
| 8. Brand colour | `data-brand` | `blue`, `red`, `orange`, `yellow`, `green`, `purple` |
| 7. Switch | `data-switch-theme` | `default`, `brand` |
| 3. Size | `data-control-size` | `small`, `medium`, `x-small`, `large` |

Example: `<div data-brand="green">` turns every brand button inside it green.

### Motion

Durations, curves and distances from Figma's **9. Motion**, with shadcn's timings.

| Variables | Tailwind |
|---|---|
| `--motion-duration-quick` 100ms, `-fast` 150ms, `-base` 200ms, `-slow` 350ms, `-slower` 450ms | `duration-quick` … `duration-slower` |
| `--motion-ease-popup`, `--motion-ease-glide`, `--motion-ease-fade` | `ease-popup`, `ease-glide`, `ease-fade` |
| `--motion-slide` 0.5rem, `--motion-zoom` 0.95 | with `tw-animate-css`: `slide-in-from-top-[length:var(--motion-slide)]`, `zoom-in-[var(--motion-zoom)]` |

When someone's device asks for less motion, the longer durations drop to 150ms and the slide and zoom go away. There is no attribute to set: it follows `prefers-reduced-motion`. What to use where is in `ai/rules/tokens.md`.

### Shadows

Figma's Bevel, Skeuo and Fancy effect styles are exported too, as `shadow-bevel-*`, `shadow-skeuo-*` and `shadow-fancy-raised` (for example `shadow-bevel-primary`, `shadow-skeuo-destructive-pressed`). Each one is the Figma style layer for layer, in the same order, with the same colour tokens. Trading-only styles (Positive, Negative, crypto) are left out.

### Glass

`glass` and `glass-inset` are Tailwind utilities for the frosted panel and the well inside it (fill, border and blur together). Don't rebuild them with opacity.

## What's left out

- **Trading-only tokens** (outcome and result colours, the altitude ruler, crypto icon colours and sheens, the Up/Down button sheens) stay in Prometheus.
- **6. Social** (social sign-in button colours) is not exported yet.
- **Primitives** (the raw colour ramps) stay internal, except the brand ramp: only the ones a token points at are included, and Tailwind's own colour ramps are used where they match. Tailwind has no brand ramp, so `theme.css` adds `brand-50` to `brand-950` as colour classes (`bg-brand-500`, `text-brand-300`). It is Wright's blue in every mode; use a role first (`bg-background-brand`).

The full list is in `excluded` at the top of `tokens.json`.

## Updating from Figma

Figma's variables API needs an Enterprise plan, so the export runs inside the Figma file through the Figma MCP instead. Ask Claude (or any agent with the Figma MCP) to do this:

1. Run `scripts/figma-export.js` in the Alpha file (`tP5K2hUBcRXSfm27ghPOFY`) with `PAGE = 0`, then 1, 2 … until `page + 1` equals `pages`, and once more with `PAGE = "styles"` (text styles and the Bevel and Skeuo effect styles). Each run is read-only and returns one page, because a tool call can only return about 48 KB.
2. Save each result as a `.json` file in one folder outside the repo (use its full path below).
3. Rebuild:

   ```bash
   pnpm --filter @wright-ui/tokens import-figma <folder>   # rewrites tokens.json
   pnpm --filter @wright-ui/tokens build                 # rewrites tokens.css, theme.css, REPORT.md and the registry item
   pnpm registry:build                                   # checks the registry
   ```

4. Open a pull request. The `tokens.json` diff is the list of what changed in Figma; check `REPORT.md` for new flags.

**Order.** Tokens are written folder by folder, the way Figma's Variables panel shows them (Figma's own list is in creation order, which scattered folders through `tokens.css`). Inside a folder the Figma order is kept, so to reorder tokens, drag them in the Variables panel; the plugin API can't reorder variables. The alpha primitives (`Colors/Alpha/*`) are the exception: they are sorted by colour, step and opacity.

To change which tokens are exported, edit the lists at the top of `figma-export.js` and `excluded` in `tokens.json` together.
