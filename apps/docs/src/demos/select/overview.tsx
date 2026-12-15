"use client"

import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"

const timezones = [
  { label: "Nairobi (GMT+3)", value: "africa-nairobi" },
  { label: "Lagos (GMT+1)", value: "africa-lagos" },
  { label: "London (GMT+0)", value: "europe-london" },
  { label: "New York (GMT-5)", value: "america-new-york" },
]

export default function SelectOverview() {
  return (
    <Select items={timezones}>
      <SelectTrigger className="w-60" aria-label="Timezone">
        <SelectValue placeholder="Select a timezone" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Timezones</SelectLabel>
          {timezones.map((t) => (
            <SelectItem key={t.value} value={t.value}>
              {t.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
