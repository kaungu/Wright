import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"

export default function CheckboxInvalid() {
  return (
    <Field data-invalid className="max-w-80">
      <div className="flex items-center gap-3">
        <Checkbox id="agree" aria-invalid />
        <FieldLabel htmlFor="agree">I agree to the terms</FieldLabel>
      </div>
      <FieldError>Agree to the terms to continue.</FieldError>
    </Field>
  )
}
