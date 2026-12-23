"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const periods = [
  { label: "This week", value: "week" },
  { label: "This month", value: "month" },
  { label: "This year", value: "year" },
]
const sizes = ["default", "sm", "xs"] as const

export default function SelectSizes() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-6">
      {sizes.map((size) => (
        <div key={size} className="flex flex-col items-center gap-3">
          <Select items={periods} defaultValue="month">
            <SelectTrigger size={size} aria-label={`Period, ${size} size`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {periods.map((p) => (
                <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span className="text-label-xs text-muted-foreground">{size}</span>
        </div>
      ))}
    </div>
  )
}
