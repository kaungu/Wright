import DataTableDemo from "~/demos/data-table/overview"

// The same table with no rows: DataTable shows "No results." in a 96 row.
export default function DataTableEmpty() {
  return <DataTableDemo rows="none" />
}
