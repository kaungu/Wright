# Pagination

shadcn's Pagination on the Wright Fancy button, from the Figma kit (Pagination page in the Alpha file: `Pagination` `2236:1344`, `Pagination.Link` `2236:1200`, `Pagination.Previous` `2236:1225`, `Pagination.Next` `2236:1250`, `Pagination.Ellipsis` `2236:1259`).

```bash
npx shadcn add kaungu/Wright/pagination
```

Installs `fancy-button` too.

```tsx
<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="?page=1" /></PaginationItem>
    <PaginationItem><PaginationLink href="?page=1">1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink href="?page=2" isActive>2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationEllipsis /></PaginationItem>
    <PaginationItem><PaginationNext href="?page=3" /></PaginationItem>
  </PaginationContent>
</Pagination>
```

| Figma | Code |
|---|---|
| Row gap 4 | `PaginationContent` (`gap-1`) |
| Pagination.Link Active false: Button ghost Small, 36 square, 3. Label/Small | `PaginationLink` (`variant="ghost" size="icon"`, `text-label-sm`) |
| Active true: Button outline Small | `isActive` (`variant="outline"`, `aria-current="page"`) |
| Previous: ghost Small, padding 8 left / 16 right, chevron-left + "Previous" | `PaginationPrevious` (`text` to change the label) |
| Next: padding 16 left / 8 right, "Next" + chevron-right | `PaginationNext` |
| Breakpoint base: chevrons only | labels are `hidden sm:block` |
| Pagination.Ellipsis: 36 square, 16px ellipsis | `PaginationEllipsis` |

The look of each link (fills, borders, hover, focus) is the Wright Fancy button's. Checked against Figma: 0 mismatches.
