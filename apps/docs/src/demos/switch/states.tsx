import { Switch } from "@/components/ui/switch"

const states = [
  { label: "Off", props: {} },
  { label: "On", props: { defaultChecked: true } },
  { label: "Disabled", props: { disabled: true } },
  { label: "Disabled, on", props: { disabled: true, defaultChecked: true } },
]

export default function SwitchStates() {
  return (
    <div className="grid grid-cols-2 gap-x-10 gap-y-6 sm:grid-cols-4">
      {states.map((s) => (
        <div key={s.label} className="flex flex-col items-center gap-3">
          <Switch aria-label={s.label} {...s.props} />
          <span className="text-label-xs text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>
  )
}
