"use client"

// Tool from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Tool page (Tool 2711:5425).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/tool-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   title, icon, status   one line for a tool call; say what happened in the title
//   ToolOutput            what the tool returned, in a small Code block that scrolls after 256
import * as React from "react"
import { TerminalIcon } from "lucide-react"

import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block"
import {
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

function Tool({
  status = "done",
  title,
  icon = <TerminalIcon />,
  children,
  ...props
}: CollapsibleProps & {
  status?: "done" | "running" | "error"
  title: React.ReactNode
  icon?: React.ReactNode
}) {
  const line = (
    <TraceLine status={status === "done" ? undefined : status}>
      <TraceIcon>{icon}</TraceIcon>
      <TraceTitle>{title}</TraceTitle>
    </TraceLine>
  )

  // A running call has nothing to show yet, so it is a plain line.
  if (!children) {
    return line
  }

  return (
    <TraceCollapsible data-slot="tool" data-status={status} {...props}>
      <TraceCollapsibleTrigger>{line}</TraceCollapsibleTrigger>
      <TraceCollapsibleContent>{children}</TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function ToolOutput({
  children,
  ...props
}: React.ComponentProps<typeof CodeBlock>) {
  return (
    <CodeBlock size="sm" {...props}>
      <CodeBlockContent wrap className="max-h-64">
        {children}
      </CodeBlockContent>
    </CodeBlock>
  )
}

export { Tool, ToolOutput }
