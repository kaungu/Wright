import { cn } from "@/lib/utils"

/**
 * A small drawing of an app screen, for anatomy and Do/Don't drawings of overlays (Dialog, Sheet, Drawer…),
 * which can't render in place because the real ones portal to <body>. Children are positioned inside it.
 * `overlay` dims the page with the real background-overlay token.
 */
export function Screen({
  children,
  overlay = false,
  className,
}: {
  children?: React.ReactNode
  overlay?: boolean
  className?: string
}) {
  return (
    <div className={cn("relative h-72 w-[30rem] max-w-full rounded-xl border border-border bg-background", className)}>
      <div aria-hidden="true" className="flex flex-col gap-3 p-5">
        <div className="h-3 w-1/4 rounded-full bg-muted" />
        <div className="h-2 w-2/3 rounded-full bg-muted" />
        <div className="h-2 w-1/2 rounded-full bg-muted" />
        <div className="mt-2 grid grid-cols-3 gap-3">
          <div className="h-16 rounded-lg bg-muted" />
          <div className="h-16 rounded-lg bg-muted" />
          <div className="h-16 rounded-lg bg-muted" />
        </div>
      </div>
      {overlay && <div aria-hidden="true" className="absolute inset-0 rounded-[inherit] bg-background-overlay" />}
      {children}
    </div>
  )
}

/** The popup surface overlays share: elevated background, 1px inside border, a shadow. */
export function Surface({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative bg-popover text-popover-foreground shadow-lg after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-border",
        className
      )}
    >
      {children}
    </div>
  )
}
