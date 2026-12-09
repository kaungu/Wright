# Checkbox

shadcn's Base UI Checkbox in Wright's look, from the Figma kit (Checkboxes page, `Checkbox` `109:78` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/checkbox
```

```tsx
<div className="flex items-center gap-3">
  <Checkbox id="terms" />
  <Label htmlFor="terms">Accept terms and conditions</Label>
</div>
<Checkbox indeterminate />
<Checkbox aria-invalid />
```

| Figma | Code |
|---|---|
| Checked true · false | `checked` / `defaultChecked` |
| Indeterminate | `indeterminate` (minus icon) |
| State default · focus-visible · disabled · invalid | keyboard focus, `disabled`, `aria-invalid` |
| Box 16, radius-xs, background-primary, border-secondary, Skeuo/Inset | `size-4 rounded-xs bg-background border-input shadow-skeuo-inset` |
| Checked: background-inverse-primary, 14px icon in content-inverse-primary | `data-checked:bg-primary`, `text-primary-foreground` |
| Focus: border-focus + 3px border-focus-ring | `focus-visible:border-ring ring-3 ring-border-focus-ring` |
| Invalid: border-negative + 3px border-negative-focus-ring | `aria-invalid:border-destructive ring-border-negative-focus-ring` |
| Row gap 12 to the label | `gap-3` on the row (composition, not part of the component) |

Disabled dims to 50% through `data-disabled`, because Base UI renders the box as a `<span>`. The paired Label dims too. Checked against Figma: 0 mismatches.
