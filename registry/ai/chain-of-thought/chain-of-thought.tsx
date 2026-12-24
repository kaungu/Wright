"use client"

// Chain of Thought from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Chain of thought page (ChainOfThought 2711:3335).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/chain-of-thought-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   status, title   the icon and colour come from the status; the title says it in words
//   open            follows the status until the person opens or closes it
//   steps           a plain line, or one that opens when the step has something to show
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

function ChainOfThought({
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
      data-slot="chain-of-thought"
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

function ChainOfThoughtStep({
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
    <TraceCollapsible data-slot="chain-of-thought-step" data-status={status} {...props}>
      <TraceCollapsibleTrigger>{line}</TraceCollapsibleTrigger>
      <TraceCollapsibleContent>{children}</TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

export { ChainOfThought, ChainOfThoughtStep }
