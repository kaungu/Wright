import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

const settings = [
  { id: "price-alerts", label: "Price alerts", description: "Notify me when a watched asset moves 5%.", on: true },
  { id: "two-factor", label: "Two-factor sign-in", description: "Ask for a code from your authenticator app.", on: true },
  { id: "beta", label: "Beta features", description: "Try new tools before they ship to everyone.", on: false },
]

export default function SwitchSettings() {
  return (
    <FieldGroup className="w-full max-w-96 gap-4">
      {settings.map((s, i) => (
        <div key={s.id} className="contents">
          {i > 0 && <FieldSeparator />}
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor={s.id}>{s.label}</FieldLabel>
              <FieldDescription>{s.description}</FieldDescription>
            </FieldContent>
            <Switch id={s.id} defaultChecked={s.on} />
          </Field>
        </div>
      ))}
    </FieldGroup>
  )
}
