import { Badge, BadgeDot } from "@/components/ui/badge"

const rows = [
  { name: "INV-0142", amount: "KES 48,000", status: "Paid", intent: "success" },
  { name: "INV-0143", amount: "KES 12,500", status: "Pending", intent: "warning" },
  { name: "INV-0144", amount: "KES 9,900", status: "Overdue", intent: "danger" },
  { name: "INV-0145", amount: "KES 31,200", status: "Draft", intent: "neutral" },
]

export default function BadgeInContext() {
  return (
    <div className="w-full max-w-md divide-y divide-border rounded-lg border border-border">
      {rows.map((r) => (
        <div key={r.name} className="flex items-center justify-between gap-4 px-4 py-3">
          <div className="flex flex-col">
            <span className="text-label-sm">{r.name}</span>
            <span className="text-paragraph-xs text-muted-foreground tabular-nums">{r.amount}</span>
          </div>
          <Badge data-intent={r.intent}>
            <BadgeDot />
            {r.status}
          </Badge>
        </div>
      ))}
    </div>
  )
}
