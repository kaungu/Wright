"use client"

// Sources from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Sources page (Sources 2711:4090).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/sources-basic.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   Sources   count makes the line, Used 3 sources
//   Source    a link that opens in a new tab: title | host, with an arrow and no icon (Figma)
import * as React from "react"
import { ArrowUpRightIcon, GlobeIcon } from "lucide-react"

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

function Sources({
  count,
  title,
  children,
  ...props
}: CollapsibleProps & {
  count?: number
  /** Replaces the whole line. */
  title?: React.ReactNode
}) {
  return (
    <TraceCollapsible data-slot="sources" {...props}>
      <TraceCollapsibleTrigger>
        <TraceLine>
          <TraceIcon>
            <GlobeIcon />
          </TraceIcon>
          <TraceTitle>
            {title ??
              (count === undefined
                ? "Sources"
                : `Used ${count} ${count === 1 ? "source" : "sources"}`)}
          </TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <Trace>{children}</Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function Source({
  title,
  host,
  children,
  ...props
}: Omit<React.ComponentProps<"a">, "title"> & {
  title?: React.ReactNode
  /** Where the page lives, such as docs.astro.build. */
  host?: string
}) {
  return (
    <a data-slot="source" target="_blank" rel="noreferrer" {...props}>
      <TraceLine>
        <TraceTitle>
          {children ?? (
            <>
              {title}
              {title && host && " | "}
              {host}
            </>
          )}
          <span className="sr-only"> (opens in a new tab)</span>
        </TraceTitle>
        <TraceIcon>
          <ArrowUpRightIcon />
        </TraceIcon>
      </TraceLine>
    </a>
  )
}

export { Sources, Source }
