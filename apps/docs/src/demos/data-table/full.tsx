import DataTableDemo from "~/demos/data-table/overview"

// The same table with 50 rows and the full pagination.
export default function DataTableFull() {
  return <DataTableDemo rows="many" pagination="full" />
}
