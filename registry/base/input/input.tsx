// shadcn/ui Input, Base UI build, vega style, with Wright's tokens and text style.
// Figma: Wright UI Kit — Alpha, Inputs page (Input 115:30).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/input.tsx, with the
//   cn-input classes from apps/v4/registry/styles/style-vega.css written in.
// Wright changes classes only:
//   height     Control/control-height (36 by default; follows data-control-size like the Button)
//   box        radius-lg (10, so inputs match buttons), padding 12, background-primary + border-secondary
//              with the Skeuo/Inset shadow in light and dark (upstream: transparent, input/30 in dark, shadow-xs)
//   text       4. Paragraph/Small at every width (upstream: text-base, md:text-sm); placeholder content-secondary
//   focus      border-focus + the 3px border-focus-ring; invalid: border-negative + border-negative-focus-ring
// Figma's Icon start and Icon end are InputGroup addons in code (see input-group).
import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "border-input focus-visible:border-ring focus-visible:ring-border-focus-ring aria-invalid:ring-border-negative-focus-ring aria-invalid:border-destructive h-(--control-height) rounded-lg border bg-background px-3 text-paragraph-sm text-foreground shadow-skeuo-inset transition-[color,box-shadow] file:h-7 file:text-label-sm focus-visible:ring-3 aria-invalid:ring-3 w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
