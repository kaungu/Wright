"use client"

import * as React from "react"

import { Calendar } from "@/components/ui/calendar"
import { useMounted } from "~/lib/use-mounted"

export default function CalendarDropdown() {
  const mounted = useMounted()
  const [date, setDate] = React.useState<Date | undefined>(undefined)
  if (!mounted) return <div className="h-74 w-64" />
  return (
    <Calendar
      mode="single"
      captionLayout="dropdown"
      selected={date}
      onSelect={setDate}
      defaultMonth={new Date(1994, 5)}
      startMonth={new Date(1940, 0)}
      endMonth={new Date()}
      className="rounded-lg border border-border"
    />
  )
}
