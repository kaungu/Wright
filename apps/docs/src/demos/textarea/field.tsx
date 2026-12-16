import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

export default function TextareaField() {
  return (
    <Field className="max-w-96">
      <FieldLabel htmlFor="bio">Bio</FieldLabel>
      <Textarea id="bio" placeholder="A sentence or two about you" />
      <FieldDescription>Shown on your profile. 160 characters at most.</FieldDescription>
    </Field>
  )
}
