# Popover

shadcn's Base UI Popover in Wright's look, from the Figma kit (Popovers page in the Alpha file: `Popover.Popup` `2210:1320`, `Popover.Header` `2210:1315`, `Popover.Title` `2210:1311`, `Popover.Description` `2210:1313`).

```bash
npx shadcn add kaungu/Wright/popover
```

```tsx
<Popover>
  <PopoverTrigger render={<Button variant="outline" />}>Open</PopoverTrigger>
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Dimensions</PopoverTitle>
      <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
    </PopoverHeader>
    …
  </PopoverContent>
</Popover>
```

| Figma | Code |
|---|---|
| Popover.Popup: 288 wide, padding 16, gap 16, radius-md, background-elevated, border-opaque, Shadow/MD | `w-72 p-4 gap-4 rounded-md bg-popover border border-border shadow-md` |
| Popover.Header: gap 4 | `PopoverHeader` (`gap-1`) |
| Popover.Title: 3. Label/Small, content-primary | `PopoverTitle` (`text-label-sm text-foreground`) |
| Popover.Description: 4. Paragraph/Small, content-secondary | `PopoverDescription` |
| Side and offset | `side` (bottom), `sideOffset` (4) |

Checked against Figma: 0 mismatches.
