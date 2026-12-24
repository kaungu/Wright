"use client"

// Context from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Context page (Context 2712:2759, Context.Usage 2712:2662).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/context-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   used, limit    make the button, 8% context, and the bar in the hover card
//   ContextUsage   the card's content, to show somewhere else
import * as React from "react"
import { cn } from "@/lib/utils"

import { FancyButton } from "@/components/ui/fancy-button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Progress } from "@/components/ui/progress"

type Usage = {
  /** Tokens used so far. */
  used: number
  /** Tokens the model can hold. */
  limit: number
  /** What the tokens went to, such as input, output and reasoning. */
  rows?: { label: string; value: number }[]
}

function formatTokens(value: number) {
  if (value < 1000) {
    return String(value)
  }
  return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}k`
}

function getPercent({ used, limit }: Usage) {
  return limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0
}

function ContextUsage({
  used,
  limit,
  rows = [],
  title = "Context",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> &
  Usage & { title?: React.ReactNode }) {
  return (
    <div
      data-slot="context-usage"
      className={cn("flex w-full flex-col gap-3 text-paragraph-sm", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-label-sm">{title}</span>
        <span className="text-muted-foreground tabular-nums">
          {formatTokens(used)} / {formatTokens(limit)}
        </span>
      </div>
      <Progress
        value={getPercent({ used, limit })}
        aria-label="Context used"
      />
      {rows.length > 0 && (
        <dl className="flex flex-col gap-1">
          {rows.map((row) => (
            <div key={row.label} className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{row.label}</dt>
              <dd className="tabular-nums">{formatTokens(row.value)}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}

function Context({
  used,
  limit,
  rows,
  children,
  ...props
}: Omit<React.ComponentProps<typeof HoverCard>, "children"> &
  Usage & {
    /** Replaces the button's text. */
    children?: React.ReactNode
  }) {
  return (
    <HoverCard {...props}>
      <HoverCardTrigger
        delay={10}
        closeDelay={100}
        render={<FancyButton variant="outline" size="xs" shape="pill" />}
      >
        {children ?? `${getPercent({ used, limit })}% context`}
      </HoverCardTrigger>
      <HoverCardContent>
        <ContextUsage used={used} limit={limit} rows={rows} />
      </HoverCardContent>
    </HoverCard>
  )
}

export { Context, ContextUsage }
