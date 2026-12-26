"use client"

// Task from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Task page (Task 2711:4710).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/task-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   status, title   the icon and colour come from the status; the title says it in words
//   open            follows the status until the person opens or closes it
//   steps           lines without icons
import * as React from "react"
import {
  CircleAlertIcon,
  CircleCheckIcon,
  LoaderCircleIcon,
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

function StatusIcon({ status }: { status: "done" | "running" | "error" }) {
  if (status === "running") {
    return <LoaderCircleIcon className="animate-spin motion-reduce:animate-none" />
  }
  return status === "error" ? <CircleAlertIcon /> : <CircleCheckIcon />
}

function Task({
  status = "done",
  title,
  open,
  defaultOpen,
  onOpenChange,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof TraceCollapsible>,
  "open" | "title"
> & {
  open?: boolean
  status?: "done" | "running" | "error"
  title: React.ReactNode
}) {
  const [ownOpen, setOwnOpen] = React.useState(defaultOpen)

  return (
    <TraceCollapsible
      data-slot="task"
      data-status={status}
      open={open ?? ownOpen ?? status === "running"}
      onOpenChange={(nextOpen, details) => {
        setOwnOpen(nextOpen)
        onOpenChange?.(nextOpen, details)
      }}
      {...props}
    >
      <TraceCollapsibleTrigger>
        <TraceLine status={status === "done" ? undefined : status}>
          <TraceIcon>
            <StatusIcon status={status} />
          </TraceIcon>
          <TraceTitle>{title}</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent keepMounted>
        <Trace>{children}</Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function TaskStep({
  status = "done",
  children,
  ...props
}: Omit<React.ComponentProps<typeof TraceLine>, "status"> & {
  status?: "done" | "running" | "error"
}) {
  return (
    <TraceLine status={status === "done" ? undefined : status} {...props}>
      <TraceTitle>{children}</TraceTitle>
    </TraceLine>
  )
}

export { Task, TaskStep }
