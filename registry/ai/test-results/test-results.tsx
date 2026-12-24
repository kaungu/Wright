"use client"

// Test Results from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Test results page (TestResults 2711:5239).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/test-results-suites.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   TestResults        Ran 5 tests, 1 failed; while the tests run it is a plain line with the command
//   TestResultsSuite   one file, open when a test in it failed
//   TestResultsTest    check, x or circle-dashed; a failed test opens onto its error
import * as React from "react"
import {
  CheckIcon,
  CircleDashedIcon,
  FileCodeIcon,
  FlaskConicalIcon,
  XIcon,
} from "lucide-react"

import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block"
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

type Counts = {
  total?: number
  failed?: number
  skipped?: number
}

function formatCounts({ total = 0, failed = 0, skipped = 0 }: Counts) {
  return [
    `${total} ${total === 1 ? "test" : "tests"}`,
    failed > 0 && `${failed} failed`,
    skipped > 0 && `${skipped} skipped`,
  ]
    .filter(Boolean)
    .join(", ")
}

function TestResults({
  status,
  command,
  total,
  failed = 0,
  skipped,
  title,
  children,
  ...props
}: CollapsibleProps &
  Counts & {
    /** Passed or failed comes from the counts, so only running needs setting. */
    status?: "passed" | "failed" | "running"
    /** Shown while the tests run. */
    command?: string
    /** Replaces the whole line. */
    title?: React.ReactNode
  }) {
  const state = status ?? (failed > 0 ? "failed" : "passed")
  const line = (
    <TraceLine
      status={
        state === "running"
          ? "running"
          : state === "failed"
            ? "error"
            : undefined
      }
    >
      <TraceIcon>
        <FlaskConicalIcon />
      </TraceIcon>
      <TraceTitle>
        {title ??
          (state === "running"
            ? `Running ${command ?? "the tests"}`
            : `Ran ${formatCounts({ total, failed, skipped })}`)}
      </TraceTitle>
    </TraceLine>
  )

  if (state === "running" || !children) {
    return line
  }

  return (
    <TraceCollapsible data-slot="test-results" data-status={state} {...props}>
      <TraceCollapsibleTrigger>{line}</TraceCollapsibleTrigger>
      <TraceCollapsibleContent keepMounted>
        <Trace>{children}</Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function TestResultsSuite({
  name,
  total,
  failed = 0,
  skipped,
  defaultOpen = failed > 0,
  children,
  ...props
}: React.ComponentProps<typeof TraceCollapsible> &
  Counts & {
    name: string
  }) {
  return (
    <TraceCollapsible
      data-slot="test-results-suite"
      defaultOpen={defaultOpen}
      {...props}
    >
      <TraceCollapsibleTrigger>
        <TraceLine status={failed > 0 ? "error" : undefined}>
          <TraceIcon>
            <FileCodeIcon />
          </TraceIcon>
          <TraceTitle>
            {name}, {formatCounts({ total, failed, skipped })}
          </TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent keepMounted>
        <Trace>{children}</Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

const testIcons = {
  passed: <CheckIcon />,
  failed: <XIcon />,
  skipped: <CircleDashedIcon />,
}

function TestResultsTest({
  name,
  status = "passed",
  children,
  ...props
}: React.ComponentProps<typeof TraceCollapsible> & {
  name: string
  status?: "passed" | "failed" | "skipped"
}) {
  const line = (
    <TraceLine status={status === "failed" ? "error" : undefined}>
      <TraceIcon>{testIcons[status]}</TraceIcon>
      <TraceTitle>
        {status === "skipped" ? `Skipped ${name}` : name}
        {status !== "skipped" && <span className="sr-only">, {status}</span>}
      </TraceTitle>
    </TraceLine>
  )

  if (!children) {
    return line
  }

  return (
    <TraceCollapsible
      data-slot="test-results-test"
      data-status={status}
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

export { TestResults, TestResultsSuite, TestResultsTest }
