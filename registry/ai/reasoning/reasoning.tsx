"use client"

// Reasoning from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Reasoning page (Reasoning 2711:3976).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/reasoning-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   status, title, duration   the line reads Thinking, then Thought for 5s
//   open                      follows the status until the person opens or closes it
import * as React from "react"

import {
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

type ReasoningProps = Omit<
  React.ComponentProps<typeof TraceCollapsible>,
  "open" | "title"
> & {
  open?: boolean
  status?: "running" | "done"
  /** How long the model thought, in seconds. */
  duration?: number
  title?: React.ReactNode
}

function Reasoning({
  status = "done",
  duration,
  title,
  open,
  defaultOpen,
  onOpenChange,
  children,
  ...props
}: ReasoningProps) {
  const [ownOpen, setOwnOpen] = React.useState(defaultOpen)

  const line = (
    <TraceLine status={status === "running" ? "running" : undefined}>
      <TraceTitle>
        {title ??
          (status === "running"
            ? "Thinking"
            : duration === undefined
              ? "Thought"
              : `Thought for ${duration}s`)}
      </TraceTitle>
    </TraceLine>
  )

  // Nothing to open until the first text arrives.
  if (!children) {
    return line
  }

  return (
    <TraceCollapsible
      data-slot="reasoning"
      data-status={status}
      open={open ?? ownOpen ?? status === "running"}
      onOpenChange={(nextOpen, details) => {
        setOwnOpen(nextOpen)
        onOpenChange?.(nextOpen, details)
      }}
      {...props}
    >
      <TraceCollapsibleTrigger>{line}</TraceCollapsibleTrigger>
      <TraceCollapsibleContent className="whitespace-pre-wrap">
        {children}
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

export { Reasoning }
