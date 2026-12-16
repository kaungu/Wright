"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Mango", value: "mango" },
]

const states = [
  { label: "Placeholder", props: {}, trigger: {} },
  { label: "Filled", props: { defaultValue: "mango" }, trigger: {} },
  { label: "Invalid", props: {}, trigger: { "aria-invalid": true } },
  { label: "Disabled", props: { disabled: true }, trigger: {} },
]

export default function SelectStates() {
  return (
    <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      {states.map((s) => (
        <div key={s.label} className="flex flex-col gap-2">
          <span className="text-label-xs text-muted-foreground">{s.label}</span>
          <Select items={fruits} {...s.props}>
            <SelectTrigger className="w-52" aria-label={s.label} {...s.trigger}>
              <SelectValue placeholder="Select a fruit" />
            </SelectTrigger>
            <SelectContent>
              {fruits.map((f) => (
                <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ))}
    </div>
  )
}
