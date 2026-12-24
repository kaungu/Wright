# Data Table

The Data Table from the Figma kit (Data tables page in the Alpha file: `DataTable` `2509:3413`, State Default | Selected | Empty, with `DataTable.Toolbar` `2509:2497`, `DataTable.ColumnHeader` `2509:2489` and `DataTable.Pagination` `2517:9471`). shadcn has no Data Table component, only a guide that builds one on Table with [TanStack Table v9](https://tanstack.com/table) and a few reusable parts in its Tasks example; Wright packages those parts as one item, built from Wright's Table, Button, Dropdown Menu and Select. It installs them with it.

```bash
npx shadcn add kaungu/Wright/data-table
```

```tsx
const table = useTable({ features: dataTableFeatures, data, columns, state, ...handlers })

<DataTableToolbar>
  <Input placeholder="Filter emails..." className="max-w-96" … />
  <DataTableViewOptions table={table} />
</DataTableToolbar>
<DataTable table={table} />
<DataTablePagination table={table} variant="full" />
```

| Part | Figma | Code |
|---|---|---|
| `DataTableToolbar` | DataTable.Toolbar: 16 above and below, 8 between, a 384 filter Input and the outline Columns button at the end | `flex items-center gap-2 py-4`; the filter is yours (`max-w-96`) |
| `DataTableViewOptions` | Columns: outline Small button with a chevron, a menu of checkbox items | Dropdown Menu, one checkbox item per hideable column (shadcn's guide) |
| `DataTable` | the Table in a 1px border-opaque frame with radius-lg (10); "No results." in a 96 row when empty | `rounded-lg border border-border overflow-hidden`; `emptyMessage` |
| `DataTableColumnHeader` | Sort None / Ascending / Descending × default / hover: a 32 ghost button, padding 8, gap 6, radius-lg, Label/Small, chevrons-up-down / arrow-up / arrow-down | a ghost Fancy button at `h-8 gap-1.5 px-2`, `-ml-2` so the title lines up with the cells; its menu has Asc, Desc and Hide (shadcn's Tasks example) |
| `DataTablePagination variant="simple"` | Pagination Simple: "0 of 5 row(s) selected." in Paragraph/Small content-secondary, outline Small Previous and Next | as shadcn's guide |
| `DataTablePagination variant="full"` | Pagination Full: groups 32 apart; "Rows per page" (Label/Small) with a 72 Select; "Page 1 of 10" in a 100 box; four 36 outline icon buttons | as shadcn's Tasks example at Wright sizes: 36 buttons and Select (shadcn squeezes them to 32), `pageSizes` (10, 20, 25, 30, 40, 50); first and last hide below `lg` |

Rows per page is in Wright since kit v0.24.0 (Ryan, 15 Dec). In Figma's example the selected rows are background-tertiary (Table's `data-state="selected"`), numbers are Mono Label/Small right-aligned (`font-mono text-label-sm tabular-nums`), and the row actions button is a 36 ghost icon button that fills the 36 row (`-my-2` on the button).

**Features.** TanStack v9 only includes the features you register. The parts call the row selection, pagination, sorting, filtering and column visibility APIs, so pass `dataTableFeatures` (exported here, the set from shadcn's guide) or your own set with those features to `useTable`. Type your columns with `createColumnHelper<DataTableFeatures, TData>()`. The pagination reads `table.state.pagination`, so keep the default state selector (or select that slice).

Known difference: Table draws each row line inside the row in Figma (36) and under it in code (37), so the whole table is 1px taller per line than Figma. This comes from Table and is the same on the Tables page.

Checked against Figma in Storybook: 0 mismatches apart from that line.
