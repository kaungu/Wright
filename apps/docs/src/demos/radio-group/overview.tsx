import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const options = [
  { value: "default", label: "Default" },
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" },
]

export default function RadioGroupOverview() {
  return (
    <RadioGroup defaultValue="comfortable" aria-label="Density" className="w-fit">
      {options.map((o) => (
        <div key={o.value} className="flex items-center gap-3">
          <RadioGroupItem value={o.value} id={`density-${o.value}`} />
          <Label htmlFor={`density-${o.value}`}>{o.label}</Label>
        </div>
      ))}
    </RadioGroup>
  )
}
