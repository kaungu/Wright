import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const states = [
  { label: "Off", value: "", props: {} },
  { label: "On", value: "on", props: {} },
  { label: "Invalid", value: "", props: { "aria-invalid": true } },
  { label: "Disabled", value: "", props: { disabled: true } },
  { label: "Disabled, on", value: "on", props: { disabled: true } },
]

export default function RadioGroupStates() {
  return (
    <div className="grid grid-cols-3 gap-x-10 gap-y-6 sm:grid-cols-5">
      {states.map((s) => (
        <div key={s.label} className="flex flex-col items-center gap-3">
          <RadioGroup defaultValue={s.value} aria-label={s.label} className="w-fit">
            <RadioGroupItem value="on" aria-label={s.label} {...s.props} />
          </RadioGroup>
          <span className="text-label-xs text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>
  )
}
