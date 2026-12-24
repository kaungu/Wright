import { CheckIcon, TriangleAlertIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/** Do / Don't / Caution examples, side by side, each a live mini layout like Uber Base. */
export function Guidelines({ children }: { children: React.ReactNode }) {
  return <div className="my-6 grid gap-x-6 gap-y-8 sm:grid-cols-2">{children}</div>
}

const tones = {
  do: { label: "Do", icon: CheckIcon, badge: "bg-background-positive-light text-content-positive", bar: "bg-content-positive" },
  dont: { label: "Don't", icon: XIcon, badge: "bg-background-negative-light text-destructive", bar: "bg-destructive" },
  caution: {
    label: "Caution",
    icon: TriangleAlertIcon,
    badge: "bg-background-warning-light text-content-warning",
    bar: "bg-content-warning",
  },
}

function Example({
  tone,
  caption,
  children,
  className,
}: {
  tone: keyof typeof tones
  caption: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  const t = tones[tone]
  const Icon = t.icon
  return (
    <figure className="flex min-w-0 flex-col">
      <div
        className={cn(
          "relative flex min-h-56 flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border border-border bg-background-secondary p-8",
          className
        )}
      >
        <span className={cn("absolute inset-x-0 bottom-0 h-1", t.bar)} />
        {children}
      </div>
      <figcaption className="mt-3">
        <span className={cn("inline-flex h-6 items-center gap-1 rounded-full px-2 text-label-xs", t.badge)}>
          <Icon className="size-3" />
          {t.label}
        </span>
        <p className="mt-2 text-paragraph-sm text-muted-foreground">{caption}</p>
      </figcaption>
    </figure>
  )
}

export const Do = (props: Omit<React.ComponentProps<typeof Example>, "tone">) => <Example tone="do" {...props} />
export const Dont = (props: Omit<React.ComponentProps<typeof Example>, "tone">) => <Example tone="dont" {...props} />
export const Caution = (props: Omit<React.ComponentProps<typeof Example>, "tone">) => (
  <Example tone="caution" {...props} />
)
