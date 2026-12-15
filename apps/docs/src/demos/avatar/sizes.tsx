import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar"

const sizes = [
  { size: "xs", label: "xs · 28" },
  { size: "sm", label: "sm · 36" },
  { size: "md", label: "md · 48" },
  { size: "lg", label: "lg · 56" },
] as const

export default function AvatarSizes() {
  return (
    <div className="flex items-end gap-8">
      {sizes.map((s) => (
        <div key={s.size} className="flex flex-col items-center gap-3">
          <Avatar size={s.size}>
            <AvatarFallback>RK</AvatarFallback>
            <AvatarBadge data-intent="success" />
          </Avatar>
          <span className="text-label-xs text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>
  )
}
