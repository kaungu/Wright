import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldFieldset() {
  return (
    <FieldSet className="w-full max-w-96">
      <FieldLegend>Shipping address</FieldLegend>
      <FieldDescription>Where should we send your order?</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="street">Street</FieldLabel>
          <Input id="street" placeholder="14 Riverside Drive" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="city">City</FieldLabel>
            <Input id="city" placeholder="Nairobi" />
          </Field>
          <Field>
            <FieldLabel htmlFor="postcode">Postcode</FieldLabel>
            <Input id="postcode" placeholder="00100" />
          </Field>
        </div>
        <Field orientation="horizontal">
          <Checkbox id="billing" defaultChecked />
          <FieldLabel htmlFor="billing">Use as billing address</FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}
