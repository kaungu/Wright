"use client"

// shadcn/ui Label, Base UI build, vega style, with Wright's text style.
// Figma: Wright UI Kit — Alpha, Labels page (Label 2164:1018).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/label.tsx, with the
//   cn-label classes from apps/v4/registry/styles/style-vega.css written in.
// Wright changes classes only: text-sm leading-none font-medium → text-label-sm (3. Label/Small: 14/16,
// weight 500), in content-primary. Disabled stays opacity 50%, as in Figma; it also dims after a Base UI
// control that marks itself data-disabled (Checkbox, Radio, Switch render spans, so peer-disabled misses them).
import * as React from "react"
import { cn } from "@/lib/utils"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "gap-2 text-label-sm text-foreground group-data-[disabled=true]:opacity-50 peer-disabled:opacity-50 peer-data-disabled:opacity-50 flex items-center select-none group-data-[disabled=true]:pointer-events-none peer-disabled:cursor-not-allowed peer-data-disabled:cursor-not-allowed",
        className
      )}
      {...props}
    />
  )
}

export { Label }
