import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupHorizontal() {
  return (
    <RadioGroup defaultValue="card" aria-label="Payment method" className="flex w-fit gap-6">
      {["Card", "M-Pesa", "Bank"].map((label) => (
        <div key={label} className="flex items-center gap-3">
          <RadioGroupItem value={label.toLowerCase()} id={`pay-${label}`} />
          <Label htmlFor={`pay-${label}`}>{label}</Label>
        </div>
      ))}
    </RadioGroup>
  )
}
