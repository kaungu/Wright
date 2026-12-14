# Table

shadcn's Base UI Table in Wright's look, from the Figma kit (Tables page in the Alpha file: `Table` `2447:1899`, `Table.Row` `2447:1889`, `Table.Cell` `2447:1855`, `Table.Head` `2447:1829`, `Table.Footer` `2447:1890`, `Table.Caption` `2447:1897`). A plain, responsive table for showing rows of data. For sorting, filtering and pagination, build a Data Table on top of it (not in the registry yet).

```bash
npx shadcn add kaungu/Wright/table
```

```tsx
<Table>
  <TableCaption>A list of your recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">INV001</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell>Total</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>
```

| Figma | Code |
|---|---|
| Table: 4. Paragraph/Small, content-primary, scrolls sideways when it doesn't fit | `Table` (wrapped in `data-slot="table-container"`) |
| Table.Head: 40 tall, 8 side padding, 3. Label/Small | `TableHead` (`h-10 px-2`) |
| Table.Cell: 8 padding | `TableCell` (`p-2`) |
| Table.Row State Default / Hover (background-secondary) / Selected (background-tertiary), 1px border-opaque line below, none under the last row | `TableRow`; set `data-state="selected"` for a selected row |
| Table.Footer: background-secondary, border-opaque line above, Label/Small | `TableFooter` |
| Table.Caption: Paragraph/Small, content-secondary, 16 below the table | `TableCaption` |

Checked against Figma in Storybook: 0 mismatches.
