"use client"

// Inline Citation from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Inline citation page (InlineCitation 2712:3202, InlineCitation.Source 2712:3118).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/inline-citation-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   href, title, description, host   an X Small secondary pill with the site, and a hover card about the page
//   the pill is the link, so it works by touch and keyboard too (shadcn's is a button)
import * as React from "react"
import { cn } from "@/lib/utils"

import { fancyButtonVariants } from "@/components/ui/fancy-button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

function getHost(href: string) {
  try {
    return new URL(href).hostname.replace(/^www\./, "")
  } catch {
    return href
  }
}

function InlineCitation({
  href,
  host = getHost(href),
  title,
  description,
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof HoverCardTrigger>,
  "title" | "children"
> & {
  href: string
  /** The site, read from the link when left out. */
  host?: string
  title: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <HoverCard>
      <HoverCardTrigger
        delay={10}
        closeDelay={100}
        href={href}
        target="_blank"
        rel="noreferrer"
        className={cn(
          fancyButtonVariants({
            variant: "secondary",
            size: "xs",
            shape: "pill",
          }),
          "align-middle",
          className
        )}
        {...props}
      >
        {host}
        <span className="sr-only"> (opens in a new tab)</span>
      </HoverCardTrigger>
      <HoverCardContent>
        <InlineCitationSource
          href={href}
          host={host}
          title={title}
          description={description}
        />
      </HoverCardContent>
    </HoverCard>
  )
}

function InlineCitationSource({
  href,
  host = getHost(href),
  title,
  description,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  href: string
  host?: string
  title: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <div
      data-slot="inline-citation-source"
      className={cn("flex min-w-0 flex-col gap-1", className)}
      {...props}
    >
      <div className="text-label-sm">{title}</div>
      {description && (
        <p className="text-paragraph-sm text-muted-foreground">{description}</p>
      )}
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="w-fit rounded-xs text-paragraph-xs text-muted-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-border-focus-ring"
      >
        {host}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  )
}

export { InlineCitation, InlineCitationSource }
