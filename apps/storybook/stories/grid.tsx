// A labelled variant grid, laid out like the Figma kit's Buttons page: the property name on top,
// its values over the columns, and the row values down the left.
import type { ReactNode } from "react"

type GridProps<R extends string, C extends string> = {
  rowLabel: string
  rows: readonly R[]
  columnLabel: string
  columns: readonly C[]
  /** Forced pseudo state per column (see the `pseudo` story parameter). */
  force?: (column: C) => string | undefined
  /** Display names, when the code value differs from the Figma name (xs → "X Small · xs"). */
  name?: (value: R | C) => string
  cell: (row: R, column: C) => ReactNode
}

export function Grid<R extends string, C extends string>({
  rowLabel,
  rows,
  columnLabel,
  columns,
  force,
  name = (value) => value,
  cell,
}: GridProps<R, C>) {
  return (
    <table className="border-separate border-spacing-x-6 border-spacing-y-4">
      <thead>
        <tr>
          <th className="text-left align-bottom text-label-xs text-muted-foreground">{rowLabel}</th>
          <th colSpan={columns.length} className="text-left text-label-xs text-muted-foreground">
            {columnLabel}
          </th>
        </tr>
        <tr>
          <th />
          {columns.map((column) => (
            <th key={column} className="text-left text-label-sm-strong text-foreground">
              {name(column)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row}>
            <th className="pr-2 text-left text-label-sm-strong text-foreground">{name(row)}</th>
            {columns.map((column) => (
              <td key={column} data-force={force?.(column)} className="align-middle">
                {cell(row, column)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function figmaUrl(nodeId: string) {
  return `https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=${nodeId.replace(":", "-")}`
}
