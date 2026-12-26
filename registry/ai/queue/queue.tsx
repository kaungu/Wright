"use client"

// Queue from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Queue page (Queue 2711:3848, Queue.Group 2711:3746).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/queue-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   QueueGroup   3 to do or 1 completed; both start open
//   QueueItem    circle, circle-dot or circle-check by status; an item with children opens
import * as React from "react"
import {
  CircleCheckIcon,
  CircleDotIcon,
  CircleIcon,
  ListChecksIcon,
  ListTodoIcon,
} from "lucide-react"

import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

// Omit on each half of the union, so a controlled one still has to come with onOpenChange.
type CollapsibleProps =
  React.ComponentProps<typeof TraceCollapsible> extends infer Props
    ? Props extends unknown
      ? Omit<Props, "title">
      : never
    : never

function Queue(props: React.ComponentProps<typeof Trace>) {
  return <Trace data-slot="queue" {...props} />
}

function QueueGroup({
  status = "pending",
  count,
  title,
  defaultOpen = true,
  children,
  ...props
}: CollapsibleProps & {
  status?: "pending" | "completed"
  count?: number
  /** Replaces the whole line. */
  title?: React.ReactNode
}) {
  return (
    <TraceCollapsible
      data-slot="queue-group"
      data-status={status}
      defaultOpen={defaultOpen}
      {...props}
    >
      <TraceCollapsibleTrigger>
        <TraceLine>
          <TraceIcon>
            {status === "completed" ? <ListChecksIcon /> : <ListTodoIcon />}
          </TraceIcon>
          <TraceTitle>
            {title ??
              [count, status === "completed" ? "completed" : "to do"]
                .filter((part) => part !== undefined)
                .join(" ")}
          </TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent keepMounted>
        <Trace>{children}</Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

const itemIcons = {
  pending: <CircleIcon />,
  "in-progress": <CircleDotIcon />,
  completed: <CircleCheckIcon />,
}

function QueueItem({
  status = "pending",
  title,
  children,
  ...props
}: CollapsibleProps & {
  status?: "pending" | "in-progress" | "completed"
  title: React.ReactNode
}) {
  const line = (
    <TraceLine status={status === "in-progress" ? "running" : undefined}>
      <TraceIcon>{itemIcons[status]}</TraceIcon>
      <TraceTitle>{title}</TraceTitle>
    </TraceLine>
  )

  if (!children) {
    return line
  }

  return (
    <TraceCollapsible data-slot="queue-item" data-status={status} {...props}>
      <TraceCollapsibleTrigger>{line}</TraceCollapsibleTrigger>
      <TraceCollapsibleContent>{children}</TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

export { Queue, QueueGroup, QueueItem }
