import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldErrorDemo() {
  return (
    <Field data-invalid className="max-w-80">
      <FieldLabel htmlFor="email-error">Email</FieldLabel>
      <Input id="email-error" type="email" defaultValue="ryan@" aria-invalid />
      <FieldError>Enter a full email address, like name@example.com.</FieldError>
    </Field>
  )
}
