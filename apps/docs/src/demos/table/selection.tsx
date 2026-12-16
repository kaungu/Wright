"use client"

import * as React from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const files = [
  { name: "Brand guidelines.pdf", size: "4.2 MB", updated: "Today" },
  { name: "Q4 report.xlsx", size: "860 KB", updated: "Yesterday" },
  { name: "Launch deck.key", size: "18.4 MB", updated: "12 Dec" },
]

export default function TableSelection() {
  const [selected, setSelected] = React.useState<string[]>(["Q4 report.xlsx"])
  const all = selected.length === files.length
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-8">
            <Checkbox
              aria-label="Select all"
              checked={all}
              indeterminate={selected.length > 0 && !all}
              onCheckedChange={(v) => setSelected(v ? files.map((f) => f.name) : [])}
            />
          </TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Size</TableHead>
          <TableHead className="text-right">Updated</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {files.map((f) => {
          const on = selected.includes(f.name)
          return (
            <TableRow key={f.name} data-state={on ? "selected" : undefined}>
              <TableCell>
                <Checkbox
                  aria-label={`Select ${f.name}`}
                  checked={on}
                  onCheckedChange={(v) => setSelected((s) => (v ? [...s, f.name] : s.filter((x) => x !== f.name)))}
                />
              </TableCell>
              <TableCell>{f.name}</TableCell>
              <TableCell className="tabular-nums text-muted-foreground">{f.size}</TableCell>
              <TableCell className="text-right text-muted-foreground">{f.updated}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
