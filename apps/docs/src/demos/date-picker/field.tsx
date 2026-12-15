"use client"

import * as React from "react"

import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"

export default function DatePickerField() {
  const [date, setDate] = React.useState<Date | undefined>()
  return (
    <Field className="w-fit">
      <FieldLabel htmlFor="settlement">Settlement date</FieldLabel>
      <DatePicker id="settlement" value={date} onValueChange={setDate} />
      <FieldDescription>Trades settle two business days later.</FieldDescription>
    </Field>
  )
}
