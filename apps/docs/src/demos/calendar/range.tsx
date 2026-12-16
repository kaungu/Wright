"use client"

import * as React from "react"
import { addDays } from "date-fns"
import type { DateRange } from "react-day-picker"

import { Calendar } from "@/components/ui/calendar"
import { useMounted } from "~/lib/use-mounted"

export default function CalendarRange() {
  const mounted = useMounted()
  const [range, setRange] = React.useState<DateRange | undefined>(undefined)
  React.useEffect(() => {
    const today = new Date()
    setRange({ from: addDays(today, 3), to: addDays(today, 12) })
  }, [])
  if (!mounted) return <div className="h-74 w-full" />
  return (
    <Calendar
      mode="range"
      numberOfMonths={2}
      defaultMonth={new Date()}
      selected={range}
      onSelect={setRange}
      className="rounded-lg border border-border"
    />
  )
}
