# Input Group

shadcn's Input Group in Wright's Input look, from the Figma kit (Input groups page, `InputGroup` `2207:1964`, `InputGroup.Addon` `2207:1382`, `InputGroup.Button` `2207:1333`, `InputGroup.Text` `2207:1299` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/input-group
```

```tsx
<InputGroup>
  <InputGroupInput placeholder="Search…" />
  <InputGroupAddon>
    <SearchIcon />
  </InputGroupAddon>
  <InputGroupAddon align="inline-end">
    <InputGroupButton>Search</InputGroupButton>
  </InputGroupAddon>
</InputGroup>
```

| Figma | Code |
|---|---|
| InputGroup: the Input look, one focus and invalid ring for the group | `InputGroup` (focus and `aria-invalid` read from the control inside) |
| Addon inline-start · inline-end · block-start · block-end | `InputGroupAddon align` |
| Inline addon padding 6 / 8 on the outer side; the input keeps 12 on its free side and 6 next to an addon | as Figma |
| Block addons: padding 6–8 / 10 | `px-2.5`, `pt-2` / `pb-2` on the outer edge |
| InputGroup.Text: 4. Paragraph/Small, content-secondary | `InputGroupText` |
| InputGroup.Button xs 24 · sm 32 · icon-xs 24 · icon-sm 32, ghost; xs and icon-xs icons are 12 | `InputGroupButton size` (default `xs`, `variant="ghost"`) |
| State disabled: addon and control at 50% | `data-disabled="true"` on the group, `disabled` on the control |

Differences from shadcn, all to match Figma: the xs button uses radius-xs (4) and a 12px icon, where shadcn has 5 and 14, because Wright sizes step by 4; an inline addon keeps its full 8px inset when it holds a button or Kbd (shadcn pulls it 4px out), and a Kbd keeps its own radius. Checked against Figma: 0 mismatches.
