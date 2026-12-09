# Base components

shadcn components on Base UI, kept as close to upstream as possible. Wright changes here are limited to tokens and text styles, so upstream shadcn updates stay easy to take.

| Component | Status |
|---|---|
| [`alert/`](alert) | shadcn's own Alert (Base UI, vega style), untouched. Not installable: Wright's Alert replaces it, because Figma's variants are outline and subtle with Intent colours. Kept for the weekly upstream check. |
| [`breadcrumb/`](breadcrumb) | shadcn's Breadcrumb (Base UI, vega style) with Wright's Label/Small text. Installable as `breadcrumb`. [Docs](../../docs/components/breadcrumb.md) |
| [`button-group/`](button-group) | shadcn's Button Group (Base UI, vega style) for Wright Buttons: inner corners squared, ends keep the Button radius, border-opaque divider. Installable as `button-group`. [Docs](../../docs/components/button-group.md) |
| [`button/`](button) | shadcn's own Button (Base UI, vega style), untouched. Not installable: Wright's Button replaces it completely, because every variant in Figma is a Wright design. It stays here so the weekly upstream check can see what shadcn changed. |
| [`chart/`](chart) | shadcn's Chart (Recharts, vega style) with Wright tokens: Paragraph/X Small ticks, a dashed border-opaque grid and the Figma tooltip, coloured by the Chart tokens. Installable as `chart`. [Docs](../../docs/components/chart.md) |
| [`checkbox/`](checkbox) | shadcn's Checkbox (Base UI, vega style) in Wright's look: Skeuo inset box, inverse-primary when checked, minus icon when indeterminate, token focus and invalid rings. Installable as `checkbox`. [Docs](../../docs/components/checkbox.md) |
| [`field/`](field) | shadcn's Field (vega style) with Wright text styles: label, control, description and error 8px apart; invalid turns content-negative. Installable as `field`. [Docs](../../docs/components/field.md) |
| [`hover-card/`](hover-card) | shadcn's Hover Card (Base UI PreviewCard, vega style) with Wright tokens: 256 wide, padding 16, radius-lg, Shadow/MD. Installable as `hover-card`. [Docs](../../docs/components/hover-card.md) |
| [`input-group/`](input-group) | shadcn's Input Group (Base UI, vega style) in Wright's Input look, with Paragraph/Small addons and Figma-sized ghost buttons. Installable as `input-group`. [Docs](../../docs/components/input-group.md) |
| [`input/`](input) | shadcn's Input (Base UI, vega style) in Wright's look: control-height, radius-lg, Skeuo inset, Paragraph/Small, token focus and invalid rings. Installable as `input`. [Docs](../../docs/components/input.md) |
| [`kbd/`](kbd) | shadcn's Kbd and KbdGroup (Base UI, vega style) with Wright's text style and the Kbd tooltip token. Installable as `kbd`. [Docs](../../docs/components/kbd.md) |
| [`label/`](label) | shadcn's Label (vega style) with Wright's Label/Small text in content-primary. Installable as `label`. [Docs](../../docs/components/label.md) |
| [`menubar/`](menubar) | shadcn's Menubar (Base UI, vega style) with Wright tokens; its menus reuse the Dropdown menu parts. Installable as `menubar`. [Docs](../../docs/components/menubar.md) |
| [`navigation-menu/`](navigation-menu) | shadcn's Navigation Menu (Base UI, vega style) with Wright tokens: Label/Small triggers and links, background-secondary open and active states. Installable as `navigation-menu`. [Docs](../../docs/components/navigation-menu.md) |
| [`pagination/`](pagination) | shadcn's Pagination (vega style) on the Wright Button: ghost links, outline for the current page, Label/Small numbers. Installable as `pagination`. [Docs](../../docs/components/pagination.md) |
| [`popover/`](popover) | shadcn's Popover (Base UI, vega style) with Wright tokens and text styles for the header, title and description. Installable as `popover`. [Docs](../../docs/components/popover.md) |
| [`progress/`](progress) | shadcn's Progress (Base UI, vega style) with an 8px Progress/track bar and a rounded inverse-primary indicator. Installable as `progress`. [Docs](../../docs/components/progress.md) |
| [`radio-group/`](radio-group) | shadcn's Radio Group (Base UI, vega style) in Wright's look: Skeuo inset circle with an inverse-primary dot, token focus and invalid rings. Installable as `radio-group`. [Docs](../../docs/components/radio-group.md) |
| [`scroll-area/`](scroll-area) | shadcn's Scroll Area (Base UI, vega style) with the Wright focus ring on the viewport. Installable as `scroll-area`. [Docs](../../docs/components/scroll-area.md) |
| [`separator/`](separator) | shadcn's Separator (Base UI, vega style), unchanged. Installable as `separator`. [Docs](../../docs/components/separator.md) |
| [`sheet/`](sheet) | shadcn's Sheet (Base UI, vega style) with Wright text styles. Not in the Figma kit yet: it ships for the Sidebar's mobile drawer. Installable as `sheet`. [Docs](../../docs/components/sheet.md) |
| [`sidebar/`](sidebar) | shadcn's Sidebar (Base UI, vega style) matched to Figma: sidebar, floating and inset variants, Label/Small menu buttons in three sizes, badges, sub menus and the Wright focus ring. Installable as `sidebar`. [Docs](../../docs/components/sidebar.md) |
| [`slider/`](slider) | shadcn's Slider (Base UI, vega style) with a 6px background-tertiary track, an inverse-primary range and a 16px thumb with a 4px focus ring on hover and keyboard focus. Installable as `slider`. [Docs](../../docs/components/slider.md) |
| [`spinner/`](spinner) | shadcn's own Spinner (Base UI build, lucide icon), untouched. Not installable: Wright's Spinner replaces it, because Figma's Spinner is `content-secondary` on its own. Kept for the weekly upstream check. |
| [`tabs/`](tabs) | shadcn's Tabs (Base UI, vega style): a default list with raised active tabs or a line list with a 2px indicator, from the Tabs tokens. Installable as `tabs`. [Docs](../../docs/components/tabs.md) |
| [`textarea/`](textarea) | shadcn's Textarea (vega style) in Wright's Input look, 80px minimum height. Installable as `textarea`. [Docs](../../docs/components/textarea.md) |
| [`toggle-group/`](toggle-group) | shadcn's Toggle Group (Base UI, vega style) on the Wright Toggle: joined or spaced items, single or multiple selection. Installable as `toggle-group`. [Docs](../../docs/components/toggle-group.md) |
| [`toggle/`](toggle) | shadcn's Toggle (Base UI, vega style): default or outline, three sizes, background-tertiary when pressed. Installable as `toggle`. [Docs](../../docs/components/toggle.md) |
| [`tooltip/`](tooltip) | shadcn's Tooltip (Base UI, vega style) with Wright's text style. Installable as `tooltip`; shows a shortcut with Kbd. [Docs](../../docs/components/tooltip.md) |
| [`use-mobile/`](use-mobile) | shadcn's useIsMobile hook (below 768px), used by the Sidebar. Installable as `use-mobile`. [Docs](../../docs/components/sidebar.md) |
