"use client"

// shadcn/ui Separator, Base UI build, vega style: upstream as it is.
// Figma: Wright UI Kit — Alpha, Separators page (Separator 2156:1792).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026)
//   apps/v4/registry/bases/base/ui/separator.tsx (vega adds no classes of its own).
// No Wright changes: bg-border is Figma's border-opaque (200), 1px thick (border-width-sm), full width
// when horizontal and full height when vertical.
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "@/lib/utils"

function Separator({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorPrimitive.Props) {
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
