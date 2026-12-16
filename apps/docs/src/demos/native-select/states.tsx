import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

const states = [
  { label: "Default", props: {} },
  { label: "Small", props: { size: "sm" as const } },
  { label: "Invalid", props: { "aria-invalid": true } },
  { label: "Disabled", props: { disabled: true } },
]

export default function NativeSelectStates() {
  return (
    <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      {states.map((s) => (
        <div key={s.label} className="flex flex-col gap-2">
          <span className="text-label-xs text-muted-foreground">{s.label}</span>
          <NativeSelect aria-label={s.label} className="w-52" defaultValue="ke" {...s.props}>
            <NativeSelectOption value="ke">Kenya</NativeSelectOption>
            <NativeSelectOption value="ug">Uganda</NativeSelectOption>
            <NativeSelectOption value="tz">Tanzania</NativeSelectOption>
          </NativeSelect>
        </div>
      ))}
    </div>
  )
}
