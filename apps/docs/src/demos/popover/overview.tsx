"use client"

import { FancyButton } from "@/components/ui/fancy-button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

export default function PopoverOverview() {
  return (
    <Popover>
      <PopoverTrigger render={<FancyButton variant="outline" />}>Set reminder</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Payment reminder</PopoverTitle>
          <PopoverDescription>We'll email Acme Ltd before the due date.</PopoverDescription>
        </PopoverHeader>
        <Field>
          <FieldLabel htmlFor="popover-days">Days before due</FieldLabel>
          <Input id="popover-days" type="number" defaultValue={3} />
        </Field>
        <FancyButton size="xs" className="self-end">Save</FancyButton>
      </PopoverContent>
    </Popover>
  )
}
