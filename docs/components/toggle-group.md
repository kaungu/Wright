# Toggle group

shadcn's Base UI Toggle Group on the Wright Toggle, from the Figma kit (Toggle groups page, `ToggleGroup` `2205:1688` and `ToggleGroup.Item` `2205:1341` in the Alpha file). Installing it also installs Toggle.

```bash
npx shadcn add kaungu/Wright/toggle-group
```

```tsx
<ToggleGroup variant="outline" spacing={0} multiple defaultValue={["bold"]}>
  <ToggleGroupItem value="bold" aria-label="Bold"><BoldIcon /></ToggleGroupItem>
  <ToggleGroupItem value="italic" aria-label="Italic"><ItalicIcon /></ToggleGroupItem>
  <ToggleGroupItem value="underline" aria-label="Underline"><UnderlineIcon /></ToggleGroupItem>
</ToggleGroup>
```

| Figma | Code |
|---|---|
| ToggleGroup Variant default · outline | `variant` (passed to every item) |
| Spacing 0 · 2 | `spacing={0}` joins the items; `spacing={2}` (default) leaves an 8px gap |
| ToggleGroup.Item Position first · middle · last · single | worked out from the item's place in the group |
| Joined items: padding 8, square inner corners; outline items share borders | `data-[spacing=0]` classes on the item |
| Pressed: background-tertiary | the Toggle's `aria-pressed:bg-muted` |
| Single or several pressed | `multiple` (Base UI), `value` / `defaultValue` as an array |

Upstream's `data-[state=on]:bg-muted` is Radix's attribute and never matches on Base UI, so it is dropped: the pressed fill comes from the Toggle. Checked against Figma: 0 mismatches.
