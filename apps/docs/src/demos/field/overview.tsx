import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldOverview() {
  return (
    <Field className="max-w-80">
      <FieldLabel htmlFor="username">Username</FieldLabel>
      <Input id="username" placeholder="ryan" />
      <FieldDescription>This is your public display name.</FieldDescription>
    </Field>
  )
}
