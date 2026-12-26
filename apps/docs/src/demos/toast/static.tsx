import { CircleCheckIcon, OctagonXIcon, XIcon } from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"

// A still drawing of one toast for the anatomy and guidelines. The real Toast only renders inside a
// Toaster's viewport, fixed to the corner of the screen.
export default function ToastStatic({
  title = "Invoice sent",
  description = "Acme Ltd will get it by email.",
  action = "Undo",
  icon = true,
  type = "success",
}: {
  title?: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  icon?: boolean
  type?: "success" | "error"
}) {
  return (
    <div className="relative flex w-80 items-center gap-3 rounded-2xl bg-popover p-4 text-left text-popover-foreground shadow-lg before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-border">
      {icon &&
        (type === "error" ? (
          <OctagonXIcon className="size-4 shrink-0 text-destructive" />
        ) : (
          <CircleCheckIcon className="size-4 shrink-0" />
        ))}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-label-sm text-foreground">{title}</span>
        {description && <span className="text-paragraph-sm text-muted-foreground">{description}</span>}
      </div>
      {action && <FancyButton variant="outline" className="shrink-0">{action}</FancyButton>}
      <FancyButton variant="ghost" size="icon-sm" aria-label="Close toast" className="shrink-0 text-muted-foreground">
        <XIcon />
      </FancyButton>
    </div>
  )
}
