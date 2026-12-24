import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  createColumnHelper,
  useTable,
  type ColumnFiltersState,
  type ColumnVisibilityState,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table"
import { EllipsisIcon } from "lucide-react"

import { FancyButton } from "../../../registry/wright/fancy-button/fancy-button"
import { Checkbox } from "../../../registry/base/checkbox/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../registry/wright/dropdown-menu/dropdown-menu"
import { Input } from "../../../registry/base/input/input"
import {
  DataTable,
  DataTableColumnHeader,
  DataTablePagination,
  DataTableToolbar,
  DataTableViewOptions,
  dataTableFeatures,
  type DataTableFeatures,
} from "../../../registry/wright/data-table/data-table"
import { figmaUrl } from "./grid"

type Payment = {
  id: string
  amount: number
  status: "pending" | "processing" | "success" | "failed"
  email: string
}

// The five payments from shadcn's guide, as Figma draws them.
const payments: Payment[] = [
  { id: "m5gr84i9", amount: 316, status: "success", email: "ken99@example.com" },
  { id: "3u1reuv4", amount: 242, status: "success", email: "Abe45@example.com" },
  { id: "derv1ws0", amount: 837, status: "processing", email: "Monserrat44@example.com" },
  { id: "5kma53ae", amount: 874, status: "success", email: "Silas22@example.com" },
  { id: "bhqecj4p", amount: 721, status: "failed", email: "carmella@example.com" },
]

// 50 rows for the Full pagination, so there are pages to move between.
const manyPayments: Payment[] = Array.from({ length: 50 }, (_, i) => {
  const base = payments[i % payments.length]
  return { ...base, id: `${base.id}-${i}`, amount: base.amount + i }
})

const columnHelper = createColumnHelper<DataTableFeatures, Payment>()

const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ row }) => <div className="capitalize">{row.getValue("status")}</div>,
  }),
  columnHelper.accessor("email", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Email" />,
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>,
  }),
  columnHelper.accessor("amount", {
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => {
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(row.getValue("amount"))
      // Figma's Number cell: Mono Label/Small, right aligned.
      return <div className="text-right font-mono text-label-sm tabular-nums">{formatted}</div>
    },
  }),
  columnHelper.display({
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => (
      <div className="flex justify-end">
        <DropdownMenu>
          {/* A 36 ghost icon button fills the 36 row: -my-2 takes back the cell's padding (Figma). */}
          <DropdownMenuTrigger render={<FancyButton variant="ghost" size="icon-sm" className="-my-2" />}>
            <span className="sr-only">Open menu</span>
            <EllipsisIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => navigator.clipboard.writeText(row.original.id)}>
                Copy payment ID
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>View customer</DropdownMenuItem>
              <DropdownMenuItem>View payment details</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
  }),
])

type State = "Default" | "Selected" | "Empty"
type Pagination = "Simple" | "Full"

/** shadcn's guide demo, built from Wright's Data table parts: toolbar (filter + Columns), table,
 *  pagination. Selected = rows 2 and 4 picked, as in Figma. */
function Example({
  state,
  pagination,
  sorting: initialSorting = [],
}: {
  state: State
  pagination: Pagination
  sorting?: SortingState
}) {
  const data = state === "Empty" ? [] : pagination === "Full" ? manyPayments : payments
  const [sorting, setSorting] = useState<SortingState>(initialSorting)
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({})
  const [rowSelection, setRowSelection] = useState<RowSelectionState>(
    state === "Selected" ? { 1: true, 3: true } : {}
  )
  const [page, setPage] = useState({ pageIndex: 0, pageSize: pagination === "Full" ? 10 : 5 })

  const table = useTable({
    features: dataTableFeatures,
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPage,
    state: { sorting, columnFilters, columnVisibility, rowSelection, pagination: page },
  })

  return (
    <div className="w-180">
      <DataTableToolbar>
        <Input
          placeholder="Filter emails..."
          value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
          onChange={(event) => table.getColumn("email")?.setFilterValue(event.target.value)}
          className="max-w-96"
        />
        <DataTableViewOptions table={table} />
      </DataTableToolbar>
      <DataTable table={table} />
      <DataTablePagination table={table} variant={pagination === "Full" ? "full" : "simple"} />
    </div>
  )
}

const meta = {
  title: "Components/Data table",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2509:3413") },
    docs: {
      description: {
        component: `shadcn's Data Table guide (TanStack Table v9) as Wright parts (Data tables page, DataTable 2509:3413): \`DataTableToolbar\` (filter input + \`DataTableViewOptions\` Columns menu), \`DataTable\` (Table in a radius-lg border-opaque frame, "No results." when empty), \`DataTableColumnHeader\` (a 32 ghost sort button with Asc / Desc / Hide) and \`DataTablePagination\` with \`variant\` simple (Previous / Next) or full (rows per page, page count, first / previous / next / last; Ryan, 15 Dec). Register \`dataTableFeatures\` (or the same features) with \`useTable\`. Install with \`npx shadcn add kaungu/Wright/data-table\`. [Open in Figma](${figmaUrl("2509:3413")})`,
      },
    },
  },
  args: { state: "Default", pagination: "Simple" },
  argTypes: {
    state: { control: "inline-radio", options: ["Default", "Selected", "Empty"], description: "Figma State" },
    pagination: { control: "inline-radio", options: ["Simple", "Full"], description: "Figma DataTable.Pagination Variant" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** Figma State Selected: rows 2 and 4 selected (background-tertiary), "2 of 5 row(s) selected." */
export const Selected: Story = { args: { state: "Selected" } }

/** Figma State Empty: one 96 tall row with "No results." */
export const Empty: Story = { args: { state: "Empty" } }

/** Figma DataTable.Pagination Variant Full: rows per page, page X of Y, four 36 icon buttons
 *  (first and last hide below lg). */
export const FullPagination: Story = { args: { pagination: "Full" } }

/** Figma DataTable.ColumnHeader Sort: None, Ascending, Descending. */
export const ColumnHeaderSort: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Example state="Default" pagination="Simple" />
      <Example state="Default" pagination="Simple" sorting={[{ id: "email", desc: false }]} />
      <Example state="Default" pagination="Simple" sorting={[{ id: "email", desc: true }]} />
    </div>
  ),
}

/** Default and Selected in light and dark. */
export const LightAndDark: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      {(["light", "dark"] as const).map((mode) => (
        <div key={mode} className={`${mode} rounded-xl bg-background p-6 text-foreground`}>
          <Example state="Selected" pagination="Full" />
        </div>
      ))}
    </div>
  ),
}
