"use client"

import * as React from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"

const items = [
  { id: "mentions", label: "Mentions", description: "When someone @mentions you." },
  { id: "replies", label: "Replies", description: "Replies to your comments." },
  { id: "digest", label: "Weekly digest", description: "A summary every Monday." },
]

export default function CheckboxGroup() {
  const [checked, setChecked] = React.useState<string[]>(["mentions"])
  const all = checked.length === items.length
  const some = checked.length > 0 && !all
  return (
    <FieldSet className="w-full max-w-80">
      <FieldLegend variant="label">Email me about</FieldLegend>
      <FieldGroup className="gap-3">
        <Field orientation="horizontal">
          <Checkbox
            id="all"
            checked={all}
            indeterminate={some}
            onCheckedChange={(v) => setChecked(v ? items.map((i) => i.id) : [])}
          />
          <FieldLabel htmlFor="all">Everything</FieldLabel>
        </Field>
        {items.map((item) => (
          <Field key={item.id} orientation="horizontal" className="pl-7">
            <Checkbox
              id={item.id}
              checked={checked.includes(item.id)}
              onCheckedChange={(v) =>
                setChecked((prev) => (v ? [...prev, item.id] : prev.filter((x) => x !== item.id)))
              }
            />
            <div className="flex flex-col gap-1">
              <FieldLabel htmlFor={item.id}>{item.label}</FieldLabel>
              <FieldDescription>{item.description}</FieldDescription>
            </div>
          </Field>
        ))}
      </FieldGroup>
    </FieldSet>
  )
}
