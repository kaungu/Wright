# Wright components

Components and variants that exist only in Wright: Button `brand` and its brand colour modes, Intent colours, the Bevel and Skeuo shadows, glass, featured icons.

Trading-only parts from Prometheus (market activity rows, outcome and one-tap buttons) do not belong here.

| Item | Files | Notes |
|---|---|---|
| `alert` | [`alert/alert.tsx`](alert/alert.tsx) | The Figma Alert: outline and subtle, coloured by the Intent (`data-intent`). [Docs](../../docs/components/alert.md) |
| `alert-dialog` | [`alert-dialog/alert-dialog.tsx`](alert-dialog/alert-dialog.tsx) | shadcn's Alert Dialog (Base UI, vega style) with Figma's Media Variant as a prop (`default`, `destructive`): a 512 (320 small) elevated popup, Label/Large title, Wright Fancy buttons that stack on phones. [Docs](../../docs/components/alert-dialog.md) |
| `avatar` | [`avatar/avatar.tsx`](avatar/avatar.tsx) | The Figma Avatar at the kit's sizes (28, 36, 48, 56), with a status badge coloured by Intent and an AvatarGroup with a count chip. [Docs](../../docs/components/avatar.md) |
| `badge` | [`badge/badge.tsx`](badge/badge.tsx) | The Figma Badge: subtle, solid and outline, four sizes, coloured by the Intent (`data-intent`), with BadgeDot. [Docs](../../docs/components/badge.md) |
| `button` | [`button/button.tsx`](button/button.tsx) | The Figma Button, flat, based on shadcn's: every variant, size, shape and state. [Docs](../../docs/components/button.md) |
| `comment` | [`comment/comment.tsx`](comment/comment.tsx) | The Wright Comments set: Comment parts, Comment menu, Comment input and Comment list, built from Avatar, Fancy button, Dropdown menu and Input Group. [Docs](../../docs/components/comment.md) |
| `context-menu` | [`context-menu/context-menu.tsx`](context-menu/context-menu.tsx) | shadcn's Context Menu (Base UI, vega style) built from the Figma Menu parts like `dropdown-menu`: 40px items, checkbox and radio items (dot) with the indicator first. [Docs](../../docs/components/context-menu.md) |
| `data-table` | [`data-table/data-table.tsx`](data-table/data-table.tsx) | Wright's Data Table: the parts from shadcn's Data Table guide (TanStack Table v9) as one item, built from Wright's Table, Fancy button, Dropdown Menu and Select: `DataTable`, `DataTableToolbar`, `DataTableViewOptions`, `DataTableColumnHeader` and `DataTablePagination` (simple or full, with rows per page). [Docs](../../docs/components/data-table.md) |
| `date-picker` | [`date-picker/date-picker.tsx`](date-picker/date-picker.tsx) | Wright's Date Picker: shadcn's date-picker examples as `DatePicker` and `DateRangePicker`, with the Select trigger's look and the Calendar in the Wright Popover. [Docs](../../docs/components/date-picker.md) |
| `drawer` | [`drawer/drawer.tsx`](drawer/drawer.tsx) | shadcn's Drawer (Base UI, vega style) with Wright tokens, and the swipe handle shown on touch screens only (hidden when a mouse or trackpad is the main pointer, Ryan 14 Dec). [Docs](../../docs/components/drawer.md) |
| `dropdown-menu` | [`dropdown-menu/dropdown-menu.tsx`](dropdown-menu/dropdown-menu.tsx) | shadcn's Dropdown Menu (Base UI, vega style) laid out like the Figma Menu: 40px items with 3. Label/Small, 32px checkbox and radio items with the indicator first, destructive highlight token. [Docs](../../docs/components/dropdown-menu.md) |
| `empty` | [`empty/empty.tsx`](empty/empty.tsx) | shadcn's Empty (vega style) with Figma's Variant as a prop (`default`, `outline` with a dashed line inside the edge): 48 padding, a 40 icon tile, Label/Large title. [Docs](../../docs/components/empty.md) |
| `fancy-button` | [`fancy-button/fancy-button.tsx`](fancy-button/fancy-button.tsx), plus the `button-*` CSS utilities in `registry.json` | The raised button with gradients and bevels, called Button until kit v0.32.0. Wright's own components use it inside. [Docs](../../docs/components/fancy-button.md) |
| `featured-icon` | [`featured-icon/featured-icon.tsx`](featured-icon/featured-icon.tsx) | The Wright Featured icon: outline, subtle or solid (sheen, hairline and bevel), four sizes, Brand or Neutral through data-intent. [Docs](../../docs/components/featured-icon.md) |
| `select` | [`select/select.tsx`](select/select.tsx) | shadcn's Select (Base UI, vega style) in Wright's look: outline or ghost trigger, sizes down to xs (28), elevated popup, Paragraph/Small items. [Docs](../../docs/components/select.md) |
| `skeleton` | [`skeleton/skeleton.tsx`](skeleton/skeleton.tsx) | shadcn's Skeleton with Figma's Shape prop: line, block and circle, in background-tertiary. Hidden from screen readers and still under reduced motion. [Docs](../../docs/components/skeleton.md) |
| `spinner` | [`spinner/spinner.tsx`](spinner/spinner.tsx) | The Figma Spinner. Muted on its own; inside a Wright button it takes the label colour and icon size. [Docs](../../docs/components/spinner.md) |
| `switch` | [`switch/switch.tsx`](switch/switch.tsx) | The Wright Switch: classic or skeuomorphic style, circle or oval thumb, Small or X Small, default or brand theme, from the Switch tokens. [Docs](../../docs/components/switch.md) |
| `utils` | [`lib/utils.ts`](lib/utils.ts) | `cn()` with Wright's text styles registered in tailwind-merge. Keep its list in step with the text styles in `packages/tokens/theme.css` |
