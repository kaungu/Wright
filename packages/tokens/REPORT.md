# Token build report

Generated from tokens.json (2026-12-07) by scripts/build.mjs. It lists what the build had to decide, so it can be checked in Figma.

## Values off the multiples-of-4 rule

Spacing 2 and 6, border widths 1 and 2 and every radius are allowed. Everything else should sit on 4, 8, 12, 16, 20, 24, 32, 36, 40 … These are flagged, not changed.

- 8 · Badge/badge-height-xs: 22px
- 8 · Badge/badge-padding-x-sm: 10px
- 8 · Badge/badge-padding-x-lg: 14px
- 8 · Badge/badge-icon-sm: 14px
- 8 · Badge/badge-dot-xs: 6px via {1 · Spacing/spacing-sm}
- 8 · Badge/badge-dot-sm: 6px via {1 · Spacing/spacing-sm}
- 1 · Spacing/spacing-md-lg: 10px
- Control/control-padding-icon (Small): 10px
- Control/control-padding-icon (Medium): 14px

## One CSS variable, different values in Figma

These tokens share a code syntax with another token but hold a different value in at least one mode. The build gives them a variable of their own so nothing changes colour; the Figma code syntax should be updated to match.

- `Colors/Components/Tabs/active-fill` says `var(--background)`, but `--background` is `Colors/Background/background-primary`. Exported as `--tabs-active-fill`.
- `Colors/Background/background-negative (600)` says `var(--destructive)`, but `--destructive` is `Colors/Content/content-negative (600)`. Exported as `--background-negative`.
- `Colors/Core/negative` says `var(--destructive)`, but `--destructive` is `Colors/Content/content-negative (600)`. Written inline where other tokens point at it.

## Tokens that share one CSS variable (same value)

- `--background`: `Colors/Background/background-primary`, `Colors/Core/primary-b`, `Colors/Components/Tooltip/content`
- `--primary`: `Colors/Background/background-inverse-primary (900)`, `Colors/Border/border-selected (900)`
- `--destructive`: `Colors/Content/content-negative (600)`, `Colors/Border/border-negative (600)`
- `--foreground`: `Colors/Content/content-primary (950)`, `Colors/Core/primary-a`, `Colors/Components/Tooltip/background`
- `--background-brand`: `Colors/Core/brand`, `Colors/Background/background-brand (600)`
- `--background-warning`: `Colors/Core/warning`, `Colors/Background/background-warning (400)`
- `--background-positive`: `Colors/Core/positive`, `Colors/Background/background-positive (700)`
