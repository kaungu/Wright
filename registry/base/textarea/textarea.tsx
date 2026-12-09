// shadcn/ui Textarea, Base UI build, vega style, with Wright's tokens and text style.
// Figma: Wright UI Kit — Alpha, Inputs page (Textarea 115:43).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/textarea.tsx, with the
//   cn-textarea classes from apps/v4/registry/styles/style-vega.css written in.
// Wright changes classes only, the same as Input: radius-lg (10), padding 12 × 8, background-primary +
// border-secondary with the Skeuo/Inset shadow, 4. Paragraph/Small, border-focus / border-negative with
// their 3px rings. Min height 80 (Figma: 64 of text plus the padding; upstream min-h-16).
import * as React from "react"
import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "border-input focus-visible:border-ring focus-visible:ring-border-focus-ring aria-invalid:ring-border-negative-focus-ring aria-invalid:border-destructive rounded-lg border bg-background px-3 py-2 text-paragraph-sm text-foreground shadow-skeuo-inset transition-[color,box-shadow] focus-visible:ring-3 aria-invalid:ring-3 flex field-sizing-content min-h-20 w-full outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
