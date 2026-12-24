import { PanelsTopLeftIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/** The small raised square where two lines meet, or where one ends. */
export function RailHandle({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute z-10 size-2.25 rounded-[3px] border border-(--site-node-edge) bg-(--site-node) shadow-[0_1px_1px_rgb(0_0_0/0.06)]",
        className
      )}
    />
  )
}

/** A line across the window that crosses the page's two rails, with a handle on each crossing. */
export function RailCrossing({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative h-px max-xl:hidden", className)}>
      <span className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 bg-site-line" />
      <RailHandle className="-top-1 -left-1.25" />
      <RailHandle className="-top-1 -right-1.25" />
    </div>
  )
}

/** Between two parts of a page: a short line on each side of a raised tile, with a handle on every end. */
export function RailSeparator({ icon, className }: { icon?: React.ReactNode; className?: string }) {
  const line = (
    <span className="relative h-px w-full max-w-60 bg-site-line">
      <RailHandle className="-top-1 left-0" />
      <RailHandle className="-top-1 right-0" />
    </span>
  )
  return (
    <div aria-hidden="true" className={cn("flex items-center justify-center gap-5 px-6", className)}>
      {line}
      <span className="site-raised-sm flex h-7 w-9 shrink-0 items-center justify-center rounded-lg text-content-tertiary [&_svg]:size-4">
        {icon ?? <PanelsTopLeftIcon />}
      </span>
      {line}
    </div>
  )
}

/** Three lines that leave a row of things and meet in the middle, or the other way up. */
export function RailFork({ flip, className }: { flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 640 44"
      aria-hidden="true"
      className={cn("w-full overflow-visible fill-none stroke-(--site-node-edge) max-md:hidden", flip && "-scale-y-100", className)}
    >
      <path d="M4 4V12Q4 24 16 24H308Q320 24 320 36V40M636 4V12Q636 24 624 24H332Q320 24 320 36M320 4V14" vectorEffect="non-scaling-stroke" />
      {[
        [4, 4],
        [320, 4],
        [636, 4],
        [320, 42],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2} className="fill-(--site-node-edge) stroke-none" />
      ))}
    </svg>
  )
}
