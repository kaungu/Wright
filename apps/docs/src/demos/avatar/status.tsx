import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar"

const statuses = [
  { intent: "success", label: "Online" },
  { intent: "warning", label: "Away" },
  { intent: "danger", label: "Busy" },
  { intent: "neutral", label: "Offline" },
]

export default function AvatarStatus() {
  return (
    <div className="flex items-end gap-8">
      {statuses.map((s) => (
        <div key={s.intent} className="flex flex-col items-center gap-3">
          <Avatar size="md">
            <AvatarFallback>RK</AvatarFallback>
            <AvatarBadge data-intent={s.intent} aria-label={s.label} />
          </Avatar>
          <span className="text-label-xs text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>
  )
}
