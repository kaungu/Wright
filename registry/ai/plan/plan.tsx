"use client"

// Plan from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Plan page (Plan 2711:3581).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/plan-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   title, description   Plan: migrate to Base UI, 1 of 4 done
//   status               running makes the title shimmer
//   steps                circle-check, circle-dot or circle by status; a step that hasn't started is faded
import * as React from "react"
import {
  CircleCheckIcon,
  CircleDotIcon,
  CircleIcon,
  RouteIcon,
} from "lucide-react"

import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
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

function Plan({
  status = "done",
  title,
  description,
  defaultOpen = true,
  children,
  ...props
}: CollapsibleProps & {
  status?: "done" | "running"
  title: React.ReactNode
  /** How far along the plan is, such as 1 of 4 done. */
  description?: React.ReactNode
}) {
  return (
    <TraceCollapsible
      data-slot="plan"
      data-status={status}
      defaultOpen={defaultOpen}
      {...props}
    >
      <TraceCollapsibleTrigger>
        <TraceLine status={status === "running" ? "running" : undefined}>
          <TraceIcon>
            <RouteIcon />
          </TraceIcon>
          <TraceTitle>{title}</TraceTitle>
          {description && <TraceDescription>{description}</TraceDescription>}
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <Trace>{children}</Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

const stepIcons = {
  done: <CircleCheckIcon />,
  running: <CircleDotIcon />,
  pending: <CircleIcon />,
}

function PlanStep({
  status = "pending",
  children,
  ...props
}: Omit<React.ComponentProps<typeof TraceLine>, "status"> & {
  status?: "done" | "running" | "pending"
}) {
  return (
    <TraceLine status={status === "done" ? undefined : status} {...props}>
      <TraceIcon>{stepIcons[status]}</TraceIcon>
      <TraceTitle>{children}</TraceTitle>
    </TraceLine>
  )
}

export { Plan, PlanStep }
