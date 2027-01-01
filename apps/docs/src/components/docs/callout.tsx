import { InfoIcon, LightbulbIcon, TriangleAlertIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const tones = {
  note: { icon: InfoIcon, className: "border-border bg-background-secondary", iconClass: "text-muted-foreground" },
  tip: { icon: LightbulbIcon, className: "border-border bg-background-brand-light/50", iconClass: "text-content-brand" },
  warning: { icon: TriangleAlertIcon, className: "border-border bg-background-warning-light/60", iconClass: "text-content-warning" },
}

/** A short aside: a note, a tip, or a warning. */
export function Callout({
  tone = "note",
  title,
  children,
}: {
  tone?: keyof typeof tones
  title?: string
  children: React.ReactNode
}) {
  const t = tones[tone]
  const Icon = t.icon
  return (
    <div className={cn("my-6 flex gap-3 rounded-xl border p-4", t.className)}>
      <Icon className={cn("mt-0.5 size-4 shrink-0", t.iconClass)} />
      <div className="text-paragraph-sm text-muted-foreground [&_p]:m-0 [&_strong]:font-medium [&_strong]:text-foreground">
        {title && <p className="mb-1 text-label-sm text-foreground">{title}</p>}
        {children}
      </div>
    </div>
  )
}
