import { cn } from "@/lib/utils"

/**
 * Anatomy: a large drawing of the component with numbered pins, and the list of parts below.
 * Wrap each part of the drawing in <Pin n={1}> to number it.
 */
export function Anatomy({
  children,
  parts,
  className,
}: {
  children: React.ReactNode
  parts: { name: string; description: string; optional?: boolean }[]
  className?: string
}) {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border">
      <div
        className={cn(
          "flex min-h-72 items-center justify-center gap-12 bg-background-secondary px-10 pt-24 pb-24",
          "bg-[linear-gradient(var(--border-tertiary)_1px,transparent_1px),linear-gradient(90deg,var(--border-tertiary)_1px,transparent_1px)] bg-size-[24px_24px]",
          className
        )}
      >
        {children}
      </div>
      <ol className="grid border-t border-border sm:grid-cols-2">
        {parts.map((part, i) => (
          <li key={part.name} className="flex gap-3 border-b border-border p-4 sm:odd:border-r [&:nth-last-child(-n+2)]:sm:border-b-0 last:border-b-0">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-foreground font-mono text-label-xs text-background">
              {i + 1}
            </span>
            <div>
              <p className="text-label-sm">
                {part.name}
                {part.optional && <span className="ml-2 text-label-xs text-muted-foreground">Optional</span>}
              </p>
              <p className="mt-1 text-paragraph-sm text-muted-foreground">{part.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** A numbered marker beside a part of an anatomy drawing (above by default), joined to it by a line. */
export function Pin({
  n,
  side = "top",
  children,
  className,
}: {
  n: number
  side?: "top" | "bottom" | "left" | "right"
  children: React.ReactNode
  className?: string
}) {
  const vertical = side === "top" || side === "bottom"
  return (
    <span className={cn("relative inline-flex", className)}>
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute flex items-center",
          vertical ? "left-1/2 -translate-x-1/2" : "top-1/2 -translate-y-1/2",
          side === "top" && "bottom-full mb-1 flex-col",
          side === "bottom" && "top-full mt-1 flex-col-reverse",
          side === "left" && "right-full mr-1 flex-row",
          side === "right" && "left-full ml-1 flex-row-reverse"
        )}
      >
        <span className="grid size-6 place-items-center rounded-full bg-foreground font-mono text-label-xs text-background">
          {n}
        </span>
        <span className={cn("bg-foreground/40", vertical ? "h-8 w-px" : "h-px w-8")} />
        <span className="size-1.5 rounded-full bg-foreground" />
      </span>
    </span>
  )
}
