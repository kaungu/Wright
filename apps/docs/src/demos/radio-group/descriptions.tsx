import { Field, FieldContent, FieldDescription, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const plans = [
  { value: "starter", label: "Starter", description: "One project, community support." },
  { value: "team", label: "Team", description: "Unlimited projects and shared libraries." },
  { value: "enterprise", label: "Enterprise", description: "SSO, audit logs and a named contact." },
]

export default function RadioGroupDescriptions() {
  return (
    <FieldSet className="w-full max-w-80">
      <FieldLegend variant="label">Plan</FieldLegend>
      <RadioGroup defaultValue="team" className="gap-4">
        {plans.map((p) => (
          <Field key={p.value} orientation="horizontal" className="items-start">
            <RadioGroupItem value={p.value} id={`plan-${p.value}`} className="mt-0.5" />
            <FieldContent>
              <FieldLabel htmlFor={`plan-${p.value}`}>{p.label}</FieldLabel>
              <FieldDescription>{p.description}</FieldDescription>
            </FieldContent>
          </Field>
        ))}
      </RadioGroup>
    </FieldSet>
  )
}
