# Item

shadcn's Base UI Item in Wright's look, from the Figma kit (Items page in the Alpha file: `Item` `2470:2049`, `Item.Media` `2470:1866`, `Item.Group` `2484:2526`, `Item.Separator` `2470:2163`). A row of content with optional media, actions, header and footer, for settings lists, people lists and results.

```bash
npx shadcn add kaungu/Wright/item
```

```tsx
<ItemGroup>
  <Item variant="outline">
    <ItemMedia variant="icon"><InboxIcon /></ItemMedia>
    <ItemContent>
      <ItemTitle>Basic Item</ItemTitle>
      <ItemDescription>A simple item with title and description.</ItemDescription>
    </ItemContent>
    <ItemActions><FancyButton variant="outline">Action</FancyButton></ItemActions>
  </Item>
</ItemGroup>
```

| Figma | Code |
|---|---|
| Size Default: padding 16, gap 16 | `size="default"` (`p-4 gap-4`; shadcn 14) |
| Size Small: padding 12, gap 12 | `size="sm"` (`p-3 gap-3`; shadcn 10) |
| Size Extra small: padding 12 × 8, gap 8, no gap between title and description | `size="xs"` (`px-3 py-2 gap-2`) |
| Variant Default / Outline (1px border-opaque, inside stroke) / Muted (background-tertiary 50%) | `variant`; the border is drawn inside the edge (an `::after`), so all three are the same size |
| Title 3. Label/Small; Description 4. Paragraph/Small (X Small at Extra small), content-secondary, title 4 above | `ItemTitle`, `ItemDescription`, `ItemContent` (`gap-1`) |
| Item.Media Icon (16) or Image (40 / 32 / 24, radius-sm), 2 lower when there is a description | `ItemMedia variant="icon"` / `variant="image"` |
| Item.Actions slot, 8 apart | `ItemActions` |
| Show header / Show footer | `ItemHeader` / `ItemFooter` |
| Item.Group Size Default / Small / Extra small: 16 / 12 / 8 apart, matching its items | `ItemGroup` picks the gap from the items inside (`gap-4`, `gap-3`, `gap-2`) |
| Item.Separator: 8 above and below | `ItemSeparator` (`my-2`) |

Spacing is on the 4 grid in design and code (Ryan, 14 Dec 2026). Checked against Figma in Storybook: 0 mismatches.
