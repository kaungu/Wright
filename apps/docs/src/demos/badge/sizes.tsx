import { Badge, BadgeDot } from "@/components/ui/badge"

const sizes = [
  { size: "xs", label: "xs · 22" },
  { size: "sm", label: "sm · 24" },
  { size: "md", label: "md · 28" },
  { size: "lg", label: "lg · 32" },
] as const

export default function BadgeSizes() {
  return (
    <div className="flex flex-wrap items-end gap-8">
      {sizes.map((s) => (
        <div key={s.size} className="flex flex-col items-center gap-3">
          <Badge size={s.size} data-intent="brand">
            <BadgeDot />
            Beta
          </Badge>
          <span className="text-label-xs text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>
  )
}
