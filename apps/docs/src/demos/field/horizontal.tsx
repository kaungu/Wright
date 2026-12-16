import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export default function FieldHorizontal() {
  return (
    <Field orientation="horizontal" className="max-w-96">
      <FieldContent>
        <FieldLabel htmlFor="digest">Weekly digest</FieldLabel>
        <FieldDescription>A summary of activity, every Monday.</FieldDescription>
      </FieldContent>
      <Switch id="digest" defaultChecked />
    </Field>
  )
}
