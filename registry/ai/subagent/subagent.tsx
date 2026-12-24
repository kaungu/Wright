"use client"

// Subagent from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Subagent page (Subagent 2711:4467).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/subagent-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   name, status    the line reads Running, Ran or Failed to run the research subagent
//   SubagentSteps   what it did; SubagentReport is what it came back with, 12 below
//   open            follows the status until the person opens or closes it
import * as React from "react"
import {
  CircleAlertIcon,
  CircleCheckIcon,
  LoaderCircleIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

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

function StatusIcon({ status }: { status: "done" | "running" | "error" }) {
  if (status === "running") {
    return <LoaderCircleIcon className="animate-spin motion-reduce:animate-none" />
  }
  return status === "error" ? <CircleAlertIcon /> : <CircleCheckIcon />
}

const verbs = {
  done: "Ran",
  running: "Running",
  error: "Failed to run",
}

function Subagent({
  name,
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
  /** What the subagent does, such as research. */
  name?: string
  status?: "done" | "running" | "error"
  /** Replaces the whole line. */
  title?: React.ReactNode
}) {
  const [ownOpen, setOwnOpen] = React.useState(defaultOpen)

  return (
    <TraceCollapsible
      data-slot="subagent"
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
          <TraceTitle>
            {title ??
              `${verbs[status]} ${name ? `the ${name} subagent` : "a subagent"}`}
          </TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent keepMounted className="flex flex-col gap-3">
        {children}
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function SubagentSteps(props: React.ComponentProps<typeof Trace>) {
  return <Trace data-slot="subagent-steps" {...props} />
}

function SubagentStep({
  status = "done",
  title,
  children,
  ...props
}: CollapsibleProps & {
  status?: "done" | "running" | "error"
  title: React.ReactNode
}) {
  const line = (
    <TraceLine status={status === "done" ? undefined : status}>
      <TraceIcon>
        <StatusIcon status={status} />
      </TraceIcon>
      <TraceTitle>{title}</TraceTitle>
    </TraceLine>
  )

  if (!children) {
    return line
  }

  return (
    <TraceCollapsible data-slot="subagent-step" data-status={status} {...props}>
      <TraceCollapsibleTrigger>{line}</TraceCollapsibleTrigger>
      <TraceCollapsibleContent>{children}</TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function SubagentReport({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="subagent-report"
      className={cn("min-w-0 whitespace-pre-wrap", className)}
      {...props}
    />
  )
}

export { Subagent, SubagentSteps, SubagentStep, SubagentReport }
