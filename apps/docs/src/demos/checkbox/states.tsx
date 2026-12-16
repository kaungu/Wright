import { Checkbox } from "@/components/ui/checkbox"

const states = [
  { label: "Off", props: {} },
  { label: "On", props: { defaultChecked: true } },
  { label: "Mixed", props: { indeterminate: true } },
  { label: "Invalid", props: { "aria-invalid": true } },
  { label: "Disabled", props: { disabled: true } },
  { label: "Disabled, on", props: { disabled: true, defaultChecked: true } },
]

export default function CheckboxStates() {
  return (
    <div className="grid grid-cols-3 gap-x-10 gap-y-6 sm:grid-cols-6">
      {states.map((s) => (
        <div key={s.label} className="flex flex-col items-center gap-3">
          <Checkbox aria-label={s.label} {...s.props} />
          <span className="text-label-xs text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>
  )
}
