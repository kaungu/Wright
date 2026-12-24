# Token build report

Generated from tokens.json (2026-12-24) by scripts/build.mjs. It lists what the build had to decide, so it can be checked in Figma.

## Values off the multiples-of-4 rule

Spacing 2 and 6, border widths 1 and 2 and every radius are allowed. Everything else should sit on 4, 8, 12, 16, 20, 24, 32, 36, 40 … These are flagged, not changed.

- None

### Inherited from shadcn, allowed for now

Ryan kept these on 7 Dec 2026 because changing them now is too costly. They may move onto the 4 scale later; don't copy them to other components.

- 1 · Spacing/spacing-md-lg: 10px
- 8 · Badge/badge-height-xs: 22px
- 8 · Badge/badge-padding-x-sm: 10px
- 8 · Badge/badge-padding-x-lg: 14px
- 8 · Badge/badge-icon-sm: 14px
- 8 · Badge/badge-dot-xs: 6px via {1 · Spacing/spacing-sm}
- 8 · Badge/badge-dot-sm: 6px via {1 · Spacing/spacing-sm}
- Control/control-padding-icon (Small): 10px
- Control/control-padding-icon (Medium): 14px

## One CSS variable, different values in Figma

These tokens share a code syntax with another token but hold a different value in at least one mode. The build gives them a variable of their own so nothing changes colour; the Figma code syntax should be updated to match.

- None

## Tokens that share one CSS variable (same value)

- `--background`: `Colors/Background/background-primary`, `Colors/Components/Tooltip/content`, `Colors/Core/primary-b`
- `--primary`: `Colors/Background/background-inverse-primary (900)`, `Colors/Border/border-selected (900)`
- `--background-brand`: `Colors/Background/background-brand (600)`, `Colors/Core/brand`
- `--background-warning`: `Colors/Background/background-warning (400)`, `Colors/Core/warning`
- `--background-positive`: `Colors/Background/background-positive (700)`, `Colors/Core/positive`
- `--foreground`: `Colors/Content/content-primary (950)`, `Colors/Components/Tooltip/background`, `Colors/Core/primary-a`
- `--destructive`: `Colors/Content/content-negative (600)`, `Colors/Border/border-negative (600)`

## Shadows from effect styles

Each Bevel/*, Skeuo/* and Fancy/* effect style becomes a Tailwind shadow utility. Their offsets and blurs are plain numbers in Figma (only Bevel/Brand's rim blur is a variable), so the CSS uses the same numbers.

- `shadow-skeuo-brand` ← Skeuo/Brand
- `shadow-skeuo-brand-pressed` ← Skeuo/Brand pressed
- `shadow-skeuo-primary` ← Skeuo/Primary
- `shadow-skeuo-primary-pressed` ← Skeuo/Primary pressed
- `shadow-skeuo-secondary` ← Skeuo/Secondary
- `shadow-skeuo-secondary-pressed` ← Skeuo/Secondary pressed
- `shadow-skeuo-outline` ← Skeuo/Outline
- `shadow-skeuo-outline-pressed` ← Skeuo/Outline pressed
- `shadow-skeuo-destructive` ← Skeuo/Destructive
- `shadow-skeuo-destructive-pressed` ← Skeuo/Destructive pressed
- `shadow-skeuo-inset` ← Skeuo/Inset
- `shadow-bevel-brand` ← Bevel/Brand
- `shadow-bevel-brand-pressed` ← Bevel/Brand pressed
- `shadow-bevel-primary` ← Bevel/Primary
- `shadow-bevel-primary-pressed` ← Bevel/Primary pressed
- `shadow-bevel-secondary` ← Bevel/Secondary
- `shadow-bevel-secondary-hover` ← Bevel/Secondary hover
- `shadow-bevel-secondary-pressed` ← Bevel/Secondary pressed
- `shadow-bevel-outline` ← Bevel/Outline
- `shadow-bevel-outline-pressed` ← Bevel/Outline pressed
- `shadow-bevel-destructive` ← Bevel/Destructive
- `shadow-bevel-destructive-pressed` ← Bevel/Destructive pressed
- `shadow-bevel-neutral` ← Bevel/Neutral
- `shadow-bevel-brand-featured` ← Bevel/Brand featured
- `shadow-fancy-raised` ← Fancy/Raised
