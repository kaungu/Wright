# Select

shadcn's Base UI Select in Wright's look, from the Figma kit (Select page in the Alpha file: `Select.Trigger` `117:22`, `Select.Item` `117:47`, `Select.Popup` `117:48`, `Select.GroupLabel` `590:371`, `Select.Separator` `590:373`).

```bash
npx shadcn add kaungu/Wright/select
```

```tsx
<Select items={fruits}>
  <SelectTrigger className="w-56">
    <SelectValue placeholder="Select a fruit" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Fruits</SelectLabel>
      <SelectItem value="apple">Apple</SelectItem>
      <SelectItem value="pineapple" disabled>Pineapple</SelectItem>
    </SelectGroup>
    <SelectSeparator />
  </SelectContent>
</Select>

<SelectTrigger variant="ghost">…</SelectTrigger>
<SelectTrigger size="xs">…</SelectTrigger>
```

| Figma | Code |
|---|---|
| Variant outline: 36 tall, padding 12, gap 8, radius-lg, background-primary, border-secondary, Skeuo/Inset, 4. Paragraph/Small | `variant="outline"` (default) |
| Variant ghost: no fill or border; popup-open background-hover | `variant="ghost"` |
| Size mode X Small: 28 tall, gap 4, 12px chevron; padding, radius and text as the default | `size="xs"` (Wright addition, not in shadcn) |
| Placeholder content-secondary · Value content-primary | `SelectValue placeholder` |
| Chevron content-primary at 50% | built in |
| State popup-open (outline): border-focus + 3px border-focus-ring | open, and keyboard focus |
| State invalid: border-negative (+ border-negative-focus-ring on outline) | `aria-invalid` |
| State disabled: 50% | `disabled` |
| Select.Popup: background-elevated, border-opaque, radius-lg, padding 4, Shadow/MD | `SelectContent` |
| Select.Item: 32 tall, padding 6 / 8, gap 8, radius-sm, 4. Paragraph/Small; highlighted background-hover; check on the right | `SelectItem` |
| Icon start, Description | children (an icon, and a `text-paragraph-xs text-muted-foreground` line) |
| Select.GroupLabel: padding 6 / 8, 4. Paragraph/X Small, content-secondary | `SelectLabel` |
| Select.Separator: 1px border-opaque, 4 above and below | `SelectSeparator` |

It lives in `registry/wright` because of the ghost variant and the xs size. `size="sm"` (32) comes from shadcn and has no Size mode in Figma. The item keeps shadcn's layout (32px right padding with the check placed in it), which measures the same as Figma's check in the row. Checked against Figma: 0 mismatches.

Flag: shadcn's vega popup is translucent and blurred; Figma's Select.Popup is the solid elevated popup, and code follows Figma.
