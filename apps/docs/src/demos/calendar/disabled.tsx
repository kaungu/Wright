"use client"

import * as React from "react"

import { Calendar } from "@/components/ui/calendar"
import { useMounted } from "~/lib/use-mounted"

export default function CalendarDisabled() {
  const mounted = useMounted()
  const [date, setDate] = React.useState<Date | undefined>(undefined)
  if (!mounted) return <div className="h-74 w-64" />
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      disabled={[{ before: new Date() }, { dayOfWeek: [0, 6] }]}
      className="rounded-lg border border-border"
    />
  )
}
