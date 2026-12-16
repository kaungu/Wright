"use client"

import * as React from "react"

import { DatePicker } from "@/components/ui/date-picker"

export default function DatePickerOverview() {
  const [date, setDate] = React.useState<Date | undefined>()
  return <DatePicker value={date} onValueChange={setDate} aria-label="Date" />
}
