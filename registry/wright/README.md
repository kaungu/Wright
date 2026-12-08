# Wright components

Components and variants that exist only in Wright: Button `brand` and its brand colour modes, Intent colours, the Bevel and Skeuo shadows, glass, featured icons.

Trading-only parts from Prometheus (market activity rows, outcome and one-tap buttons) do not belong here.

| Item | Files | Notes |
|---|---|---|
| `alert` | [`alert/alert.tsx`](alert/alert.tsx) | The Figma Alert: outline and subtle, coloured by the Intent (`data-intent`). [Docs](../../docs/components/alert.md) |
| `button` | [`button/button.tsx`](button/button.tsx), plus the `button-*` CSS utilities in `registry.json` | The Figma Button: every variant, size, shape and state. [Docs](../../docs/components/button.md) |
| `spinner` | [`spinner/spinner.tsx`](spinner/spinner.tsx) | The Figma Spinner. Muted on its own; inside a Wright Button it takes the label colour and icon size. [Docs](../../docs/components/spinner.md) |
| `utils` | [`lib/utils.ts`](lib/utils.ts) | `cn()` with Wright's text styles registered in tailwind-merge. Keep its list in step with the text styles in `packages/tokens/theme.css` |
