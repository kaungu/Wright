"use client"
/* eslint-disable @typescript-eslint/no-explicit-any */

// Wright Data table: the parts shadcn's Data Table guide builds on top of Table with TanStack Table v9,
// packaged so a project doesn't rebuild them for every table.
// Figma: Wright UI Kit — Alpha, Data tables page (DataTable 2509:3413 State Default|Selected|Empty,
//   DataTable.Toolbar 2509:2497, DataTable.ColumnHeader 2509:2489 Sort × State,
//   DataTable.Pagination 2517:9471 Variant Simple|Full).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026): the guide's demo (apps/v4/examples/base/data-table-demo.tsx)
//   for the table, toolbar and simple pagination, and the Tasks example's reusable components
//   (apps/v4/app/(app)/examples/tasks/components/data-table-{column-header,pagination,view-options}.tsx)
//   for the column header and the full pagination.
// Wright changes:
// - Built from Wright's Table, Fancy button, Dropdown menu and Select, so sizes come from the kit: 36 buttons and
//   select (shadcn's tasks example squeezes them to 32), a 32 ghost button in the column header.
// - The bordered frame is radius-lg (10) in border-opaque.
// - Pagination has a variant: "simple" (Previous / Next, the guide) or "full" (rows per page, page count,
//   first / previous / next / last; Ryan, 15 Dec 2026). First and last hide below lg, as in shadcn.
// - The parts accept any TanStack v9 table. They call row selection, pagination, sorting and column
//   visibility APIs, so register those features (dataTableFeatures below has the guide's set).
import * as React from "react"
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_text,
  tableFeatures,
  type Column,
  type ReactTable,
  type RowData,
  type TableFeatures,
} from "@tanstack/react-table"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  ChevronsUpDownIcon,
  EyeOffIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { FancyButton } from "@/components/ui/fancy-button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// The feature set from shadcn's guide ("Set up Table Features"): filtering, column visibility, pagination,
// row selection and sorting, with the filter and sort functions string and number columns need.
const dataTableFeatures = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    text: sortFn_text,
  },
})

type DataTableFeatures = typeof dataTableFeatures

// TanStack types each table's API by the features it registers. These parts work with any table that has
// the features above, so inside they read it with every feature's API.
type AnyTable<TData extends RowData> = ReactTable<any, TData, any>

function DataTable<TFeatures extends TableFeatures, TData extends RowData>({
  table: tableProp,
  emptyMessage = "No results.",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  table: ReactTable<TFeatures, TData, any>
  emptyMessage?: React.ReactNode
}) {
  const table = tableProp as unknown as AnyTable<TData>
  const rows = table.getRowModel().rows

  return (
    <div
      data-slot="data-table"
      className={cn("border-border overflow-hidden rounded-lg border", className)}
      {...props}
    >
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id} colSpan={header.colSpan}>
                  {header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length ? (
            rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={table.getVisibleLeafColumns().length || 1}
                className="h-24 text-center"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}

function DataTableToolbar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="data-table-toolbar"
      className={cn("flex items-center gap-2 py-4", className)}
      {...props}
    />
  )
}

function DataTableViewOptions<TFeatures extends TableFeatures, TData extends RowData>({
  table: tableProp,
  label = "Columns",
  className,
}: {
  table: ReactTable<TFeatures, TData, any>
  label?: React.ReactNode
  className?: string
}) {
  const table = tableProp as unknown as AnyTable<TData>

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        data-slot="data-table-view-options"
        render={<FancyButton variant="outline" className={cn("ml-auto", className)} />}
      >
        {label} <ChevronDownIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuGroup>
          {table
            .getAllColumns()
            .filter((column) => column.getCanHide())
            .map((column) => (
              <DropdownMenuCheckboxItem
                key={column.id}
                className="capitalize"
                checked={column.getIsVisible()}
                onCheckedChange={(value) => column.toggleVisibility(!!value)}
              >
                {column.id}
              </DropdownMenuCheckboxItem>
            ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function DataTableColumnHeader<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TValue,
>({
  column: columnProp,
  title,
  className,
}: {
  column: Column<TFeatures, TData, TValue>
  title: string
  className?: string
}) {
    const column = columnProp as unknown as Column<any, TData, TValue>

  if (!column.getCanSort()) {
    return (
      <div data-slot="data-table-column-header" className={cn(className)}>
        {title}
      </div>
    )
  }

  const sorted = column.getIsSorted()

  return (
    <div
      data-slot="data-table-column-header"
      className={cn("flex items-center gap-2", className)}
    >
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <FancyButton
              variant="ghost"
              className="-ml-2 h-8 gap-1.5 px-2 data-popup-open:bg-accent"
            />
          }
        >
          <span>{title}</span>
          {sorted === "desc" ? (
            <ArrowDownIcon />
          ) : sorted === "asc" ? (
            <ArrowUpIcon />
          ) : (
            <ChevronsUpDownIcon />
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => column.toggleSorting(false)}>
              <ArrowUpIcon />
              Asc
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => column.toggleSorting(true)}>
              <ArrowDownIcon />
              Desc
            </DropdownMenuItem>
          </DropdownMenuGroup>
          {column.getCanHide() && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => column.toggleVisibility(false)}>
                  <EyeOffIcon />
                  Hide
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

function DataTablePagination<TFeatures extends TableFeatures, TData extends RowData>({
  table: tableProp,
  variant = "simple",
  pageSizes = [10, 20, 25, 30, 40, 50],
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  table: ReactTable<TFeatures, TData, any>
  variant?: "simple" | "full"
  pageSizes?: number[]
}) {
  const table = tableProp as unknown as AnyTable<TData>
  // shadcn's Tasks example reads table.state, so the table must select the pagination slice (useTable's
  // default selects all state).
  const { pageIndex, pageSize } = table.state.pagination

  return (
    <div
      data-slot="data-table-pagination"
      data-variant={variant}
      className={cn("flex items-center gap-2 py-4", className)}
      {...props}
    >
      <div className="text-muted-foreground flex-1 text-paragraph-sm">
        {table.getFilteredSelectedRowModel().rows.length} of{" "}
        {table.getFilteredRowModel().rows.length} row(s) selected.
      </div>
      {variant === "simple" ? (
        <>
          <FancyButton
            variant="outline"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </FancyButton>
          <FancyButton
            variant="outline"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </FancyButton>
        </>
      ) : (
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <p className="text-label-sm">Rows per page</p>
            <Select
              value={`${pageSize}`}
              onValueChange={(value) => table.setPageSize(Number(value))}
            >
              <SelectTrigger className="w-18">
                <SelectValue />
              </SelectTrigger>
              <SelectContent side="top">
                {pageSizes.map((size) => (
                  <SelectItem key={size} value={`${size}`}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex w-25 items-center justify-center text-label-sm">
            Page {pageIndex + 1} of {Math.max(table.getPageCount(), 1)}
          </div>
          <div className="flex items-center gap-2">
            <FancyButton
              variant="outline"
              size="icon-sm"
              className="hidden lg:flex"
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
            >
              <span className="sr-only">Go to first page</span>
              <ChevronsLeftIcon className="rtl:rotate-180" />
            </FancyButton>
            <FancyButton
              variant="outline"
              size="icon-sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <span className="sr-only">Go to previous page</span>
              <ChevronLeftIcon className="rtl:rotate-180" />
            </FancyButton>
            <FancyButton
              variant="outline"
              size="icon-sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <span className="sr-only">Go to next page</span>
              <ChevronRightIcon className="rtl:rotate-180" />
            </FancyButton>
            <FancyButton
              variant="outline"
              size="icon-sm"
              className="hidden lg:flex"
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
            >
              <span className="sr-only">Go to last page</span>
              <ChevronsRightIcon className="rtl:rotate-180" />
            </FancyButton>
          </div>
        </div>
      )}
    </div>
  )
}

export {
  dataTableFeatures,
  type DataTableFeatures,
  DataTable,
  DataTableToolbar,
  DataTableViewOptions,
  DataTableColumnHeader,
  DataTablePagination,
}
