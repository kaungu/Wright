# Tokens

- Every padding, gap, radius, border width, colour, size and duration is a Wright token. No raw numbers or hex values, in Figma or code.
- Size elements with padding and hug (auto-layout in Figma, flex/padding in code), not fixed heights or x/y offsets.
- If no token fits, flag the value. Don't invent a token or leave a silent raw value.
- **Multiples of 4 only** (Ryan, 7 Dec). Every size, padding, gap and radius is a multiple of 4: 4, 8, 12, 16, 20, 24, 32 … Never odd values, and never 2, 6, 10, 14 or 18. Border widths (1, 2) are the only exception.

## Scales

| Scale | Tokens |
|---|---|
| Spacing | none 0 · xxs 2 · xs 4 · sm 6 · md 8 · lg 12 · xl 16 · 2xl 20 · 3xl 24 · 4xl 32 · 5xl 40 · 6xl 48 · 7xl 64 |
| Radius | xs 4 · sm 6 · md 8 · lg 10 · xl 14 · 2xl 18 · full |
| Border width | sm 1 · md 2 |

> **Pending review:** the Figma kit still has tokens that break the multiples-of-4 rule: spacing xxs 2 and sm 6, radius sm 6, lg 10, xl 14 and 2xl 18. Don't use them in new work until the design owner decides whether to change or retire them.

## Colour

- Light and dark share one layout. Dark is a colour mode, not a separate design.
- Trailing chevrons use **content-secondary**, never content-primary.
- **Glass uses tokens, not opacity.** A frosted panel is `background-secondary-translucent` fill + 1px `border-opaque-translucent` stroke + the `Glass/Panel` effect. A well inside it is `background-primary-translucent` + `border-opaque-translucent` + `Glass/Inset`. Never lower a fill's opacity by hand, and never use `background-overlay-dark` for glass (it is the dialog scrim). In code use `.glass` and `.glass-inset`.

## Motion

Motion tokens are being added (roadmap phase 2). Until then, use the project's interim `--motion-*` variables and flag any new duration or easing.
