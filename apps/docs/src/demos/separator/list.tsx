import { Separator } from "@/components/ui/separator"

const rows = [
  { label: "Plan", value: "Team" },
  { label: "Seats", value: "8 of 10" },
  { label: "Billing", value: "Monthly" },
  { label: "Next invoice", value: "1 Jan 2027" },
]

export default function SeparatorList() {
  return (
    <div className="w-full max-w-sm rounded-lg border border-border">
      {rows.map((row, i) => (
        <div key={row.label}>
          {i > 0 && <Separator />}
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-paragraph-sm text-muted-foreground">{row.label}</span>
            <span className="text-label-sm text-foreground">{row.value}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
