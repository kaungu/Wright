# Base components

shadcn components on Base UI, kept as close to upstream as possible. Wright changes here are limited to tokens and text styles, so upstream shadcn updates stay easy to take.

| Component | Status |
|---|---|
| [`alert/`](alert) | shadcn's own Alert (Base UI, vega style), untouched. Not installable: Wright's Alert replaces it, because Figma's variants are outline and subtle with Intent colours. Kept for the weekly upstream check. |
| [`breadcrumb/`](breadcrumb) | shadcn's Breadcrumb (Base UI, vega style) with Wright's Label/Small text. Installable as `breadcrumb`. [Docs](../../docs/components/breadcrumb.md) |
| [`button-group/`](button-group) | shadcn's Button Group (Base UI, vega style) for Wright Buttons: inner corners squared, ends keep the Button radius, border-opaque divider. Installable as `button-group`. [Docs](../../docs/components/button-group.md) |
| [`button/`](button) | shadcn's own Button (Base UI, vega style), untouched. Not installable: Wright's Button replaces it completely, because every variant in Figma is a Wright design. It stays here so the weekly upstream check can see what shadcn changed. |
| [`kbd/`](kbd) | shadcn's Kbd and KbdGroup (Base UI, vega style) with Wright's text style and the Kbd tooltip token. Installable as `kbd`. [Docs](../../docs/components/kbd.md) |
| [`separator/`](separator) | shadcn's Separator (Base UI, vega style), unchanged. Installable as `separator`. [Docs](../../docs/components/separator.md) |
| [`spinner/`](spinner) | shadcn's own Spinner (Base UI build, lucide icon), untouched. Not installable: Wright's Spinner replaces it, because Figma's Spinner is `content-secondary` on its own. Kept for the weekly upstream check. |
| [`tooltip/`](tooltip) | shadcn's Tooltip (Base UI, vega style) with Wright's text style. Installable as `tooltip`; shows a shortcut with Kbd. [Docs](../../docs/components/tooltip.md) |
