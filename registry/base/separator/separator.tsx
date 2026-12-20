"use client"

// shadcn/ui Separator, Base UI build, vega style, plus Figma's labelled divider.
// Figma: Wright UI Kit — Alpha, Separators page (Separator 2156:1792; Show label and Label since
//   kit v0.26.0).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026)
//   apps/v4/registry/bases/base/ui/separator.tsx (vega adds no classes of its own).
// The line is upstream as it is: bg-border is Figma's border-opaque (200), 1px thick
// (border-width-sm), full width when horizontal and full height when vertical.
// Wright change:
// - `label` (Figma's Show label + Label, horizontal only). shadcn has no labelled separator, so it
//   renders two Separators with the label between them, in a flex row with gap-3 (spacing-lg, 12).
//   The label is 3. Label/X Small (12/16) in content-secondary (text-muted-foreground). Without a
//   label, or when vertical, it is the plain upstream Separator.
import * as React from "react"
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "@/lib/utils"

type SeparatorProps = SeparatorPrimitive.Props & {
  /** Text between two lines, e.g. "or". Horizontal only. */
  label?: React.ReactNode
}

function Separator({
  className,
  orientation = "horizontal",
  label,
  ...props
}: SeparatorProps) {
  if (label != null && label !== false && orientation === "horizontal") {
    return (
      <div
        data-slot="separator-group"
        className={cn(
          "flex w-full items-center gap-3",
          typeof className === "string" ? className : undefined
        )}
      >
        <Separator className="min-w-0 basis-0 grow shrink data-horizontal:w-auto" {...props} />
        <span data-slot="separator-label" className="shrink-0 text-label-xs text-muted-foreground">
          {label}
        </span>
        <Separator className="min-w-0 basis-0 grow shrink data-horizontal:w-auto" {...props} />
      </div>
    )
  }

  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
export type { SeparatorProps }
