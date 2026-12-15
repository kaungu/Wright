"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const sorts = [
  { label: "Newest first", value: "newest" },
  { label: "Oldest first", value: "oldest" },
  { label: "Name, A–Z", value: "name" },
]

export default function SelectVariants() {
  return (
    <div className="flex flex-wrap items-start gap-10">
      <div className="flex flex-col gap-3">
        <span className="text-label-xs text-muted-foreground">Outline</span>
        <Select items={sorts} defaultValue="newest">
          <SelectTrigger className="w-48" aria-label="Sort, outline">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {sorts.map((s) => (
              <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-col gap-3">
        <span className="text-label-xs text-muted-foreground">Ghost</span>
        <Select items={sorts} defaultValue="newest">
          <SelectTrigger variant="ghost" aria-label="Sort, ghost">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {sorts.map((s) => (
              <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
