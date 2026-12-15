"use client"

import * as React from "react"
import type { DateRange } from "react-day-picker"

import { DateRangePicker } from "@/components/ui/date-picker"

export default function DatePickerRange() {
  const [range, setRange] = React.useState<DateRange | undefined>()
  return <DateRangePicker value={range} onValueChange={setRange} aria-label="Stay" placeholder="Pick your dates" />
}
