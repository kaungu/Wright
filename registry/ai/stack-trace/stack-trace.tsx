"use client"

// Stack Trace from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Stack trace page (StackTrace 2711:4216).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/stack-trace-frames.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   stack          the error's stack as text: the first line, then your frames, then the framework's
//   getFrameHref   turns a frame into a link, for an editor or a repository
//   children       your own frames, instead of the ones read from the stack
import * as React from "react"
import { FileCodeIcon, LayersIcon, TerminalIcon } from "lucide-react"

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockLine,
} from "@/components/ui/code-block"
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

type Frame = {
  /** The line as it was written. */
  text: string
  name?: string
  file?: string
  line?: number
  column?: number
  /** From node_modules or Node itself. */
  framework: boolean
}

function parseStack(stack: string) {
  const [error = "", ...lines] = stack
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
  const frames = lines.map((text): Frame => {
    // "at name (file:1:2)", or "at file:1:2" for code outside a function.
    const match = text.match(/^at (?:(.+) \()?(.+?):(\d+):(\d+)\)?$/)
    return {
      text,
      name: match?.[1],
      file: match?.[2],
      line: match ? Number(match[3]) : undefined,
      column: match ? Number(match[4]) : undefined,
      framework: /node_modules|node:|<anonymous>/.test(text),
    }
  })
  return { error, frames }
}

function StackTrace({
  stack,
  title,
  getFrameHref,
  children,
  ...props
}: CollapsibleProps & {
  stack: string
  /** Replaces the line, which is Failed: and the error. */
  title?: React.ReactNode
  getFrameHref?: (frame: Frame) => string
}) {
  const { error, frames } = React.useMemo(() => parseStack(stack), [stack])
  const appFrames = frames.filter((frame) => !frame.framework)
  const frameworkFrames = frames.filter((frame) => frame.framework)

  return (
    <TraceCollapsible data-slot="stack-trace" {...props}>
      <TraceCollapsibleTrigger>
        <TraceLine status="error">
          <TraceIcon>
            <TerminalIcon />
          </TraceIcon>
          <TraceTitle>{title ?? `Failed: ${error}`}</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent keepMounted className="flex flex-col gap-3">
        <p className="font-mono text-paragraph-sm text-destructive">{error}</p>
        <Trace>
          {children ??
            appFrames.map((frame, index) => (
              <StackTraceFrame
                key={index}
                name={frame.name}
                file={frame.file ?? frame.text}
                line={frame.line}
                href={getFrameHref?.(frame)}
              />
            ))}
          {!children && frameworkFrames.length > 0 && (
            <StackTraceFrameworkFrames count={frameworkFrames.length}>
              {frameworkFrames.map((frame, index) => (
                <CodeBlockLine key={index}>{frame.text}</CodeBlockLine>
              ))}
            </StackTraceFrameworkFrames>
          )}
        </Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function StackTraceFrame({
  name,
  file,
  line,
  href,
  ...props
}: React.ComponentProps<"a"> & {
  name?: string
  file: string
  line?: number
}) {
  const content = (
    <TraceLine>
      <TraceIcon>
        <FileCodeIcon />
      </TraceIcon>
      <TraceTitle>
        {name && `${name} in `}
        {file}
        {line !== undefined && `:${line}`}
      </TraceTitle>
    </TraceLine>
  )

  if (!href) {
    return content
  }

  return (
    <a data-slot="stack-trace-frame" href={href} {...props}>
      {content}
    </a>
  )
}

/** The framework's own frames, closed by default because they rarely help. */
function StackTraceFrameworkFrames({
  count,
  children,
  ...props
}: React.ComponentProps<typeof TraceCollapsible> & { count: number }) {
  return (
    <TraceCollapsible data-slot="stack-trace-framework-frames" {...props}>
      <TraceCollapsibleTrigger>
        <TraceLine>
          <TraceIcon>
            <LayersIcon />
          </TraceIcon>
          <TraceTitle>
            {count} framework {count === 1 ? "frame" : "frames"}
          </TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <CodeBlock size="sm">
          <CodeBlockContent className="max-h-64">{children}</CodeBlockContent>
        </CodeBlock>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

export { StackTrace, StackTraceFrame, StackTraceFrameworkFrames }
