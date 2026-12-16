"use client"

import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"

export default function DatePickerStates() {
  const day = new Date(2027, 0, 11)
  return (
    <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <span className="text-label-xs text-muted-foreground">Empty</span>
        <DatePicker aria-label="Empty" />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-label-xs text-muted-foreground">Filled</span>
        <DatePicker defaultValue={day} aria-label="Filled" />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-label-xs text-muted-foreground">Range, filled</span>
        <DateRangePicker defaultValue={{ from: new Date(2026, 11, 18), to: new Date(2027, 0, 7) }} aria-label="Range" />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-label-xs text-muted-foreground">Disabled</span>
        <DatePicker disabled aria-label="Disabled" />
      </div>
    </div>
  )
}
