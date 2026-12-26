# Button Group

shadcn's Base UI Button Group for Wright [Buttons](button.md) and [Fancy buttons](fancy-button.md), from the Figma kit (Button groups page, `Button group` `106:57` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/button-group kaungu/Wright/button
```

```tsx
<ButtonGroup>
  <FancyButton variant="outline">Archive</FancyButton>
  <FancyButton variant="outline">Report</FancyButton>
  <FancyButton variant="outline">Snooze</FancyButton>
</ButtonGroup>
```

## Figma to code

| Figma | Code |
|---|---|
| Layout horizontal · vertical | `orientation="horizontal"` (default) · `"vertical"` |
| Layout split | A horizontal group of a Button and a square icon Button (`size="icon-sm"`) |
| Size | the Buttons' own `size` |
| Dividers | `<ButtonGroupSeparator />` between the Buttons (its orientation is vertical by default; use horizontal in a vertical group) |

## What changes from shadcn

- **Corners.** shadcn squares every corner and puts `rounded-md` back on the last Button. Wright squares only the inner corners, so each end keeps its Button's radius (8 at xs, 10 at sm, 14 at md and lg). Touching borders still merge.
- **Divider.** A full-height Separator in border-opaque (`bg-border`), where shadcn uses `bg-input` inset by 1px.
- **ButtonGroupText** (not in the kit yet) uses `text-label-sm`.

Checked against Figma with 138 automated checks (sizes, padding, radii per corner, borders per side, the divider): 0 mismatches.
