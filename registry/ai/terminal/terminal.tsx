"use client"

// Terminal from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Terminal page (Terminal 2711:4945).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/terminal-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   command, status, exitCode   Running pnpm test, Ran pnpm test, or pnpm test exited with code 1
//   children                    the output, in a small Code block that scrolls after 256
//   open                        follows the status until the person opens or closes it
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

function Terminal({
  command,
  status = "done",
  exitCode,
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
  command?: string
  status?: "done" | "running" | "error"
  /** The code of a command that failed. */
  exitCode?: number
  /** Replaces the whole line. */
  title?: React.ReactNode
}) {
  const [ownOpen, setOwnOpen] = React.useState(defaultOpen)

  const line = (
    <TraceLine status={status === "done" ? undefined : status}>
      <TraceIcon>
        <TerminalIcon />
      </TraceIcon>
      <TraceTitle>
        {title ??
          (status === "running"
            ? `Running ${command}`
            : status === "done"
              ? `Ran ${command}`
              : exitCode === undefined
                ? `Failed to run ${command}`
                : `${command} exited with code ${exitCode}`)}
      </TraceTitle>
    </TraceLine>
  )

  // Nothing to open until the first output arrives.
  if (!children) {
    return line
  }

  return (
    <TraceCollapsible
      data-slot="terminal"
      data-status={status}
      open={open ?? ownOpen ?? status === "running"}
      onOpenChange={(nextOpen, details) => {
        setOwnOpen(nextOpen)
        onOpenChange?.(nextOpen, details)
      }}
      {...props}
    >
      <TraceCollapsibleTrigger>{line}</TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <CodeBlock size="sm">
          <CodeBlockContent wrap className="max-h-64">
            {children}
          </CodeBlockContent>
        </CodeBlock>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

export { Terminal }
