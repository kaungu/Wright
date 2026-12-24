import { cn } from "@/lib/utils"

/** The small raised square where two lines meet, or where one ends. */
export function RailHandle({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("rail-handle absolute z-10 size-2.25", className)} />
}

/**
 * The line between two parts of a page: engraved into the background, with a raised handle at each end and a
 * small raised tile in the middle. On wide screens it runs past the rails and gets a handle where it crosses them.
 */
export function RailSeparator({ icon, className }: { icon?: React.ReactNode; className?: string }) {
  const line = "rail-line relative h-px flex-1"
  return (
    <div aria-hidden="true" className={cn("relative flex h-7 items-center gap-6 xl:-mx-12", className)}>
      <span className={line}>
        <RailHandle className="top-1/2 left-0 -translate-y-1/2" />
        <RailHandle className="top-1/2 left-12 -translate-x-1/2 -translate-y-1/2 max-xl:hidden" />
        {icon && <RailHandle className="top-1/2 right-0 -translate-y-1/2" />}
      </span>
      {icon && (
        <span className="rail-tile flex h-7 w-9 shrink-0 items-center justify-center rounded-lg text-content-tertiary [&_svg]:size-4">
          {icon}
        </span>
      )}
      <span className={cn(line, !icon && "-ml-6")}>
        {icon && <RailHandle className="top-1/2 left-0 -translate-y-1/2" />}
        <RailHandle className="top-1/2 right-12 translate-x-1/2 -translate-y-1/2 max-xl:hidden" />
        <RailHandle className="top-1/2 right-0 -translate-y-1/2" />
      </span>
    </div>
  )
}
