// Suggestion from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Suggestion page (Suggestion 2712:3894, Suggestion.Group 2712:3965).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/suggestion-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   Suggestion        an X Small outline pill
//   SuggestionGroup   one row that scrolls sideways and fades where there is more. The 4 around the pills
//                     keeps their focus rings from being cut off
import * as React from "react"
import { cn } from "@/lib/utils"

import { FancyButton } from "@/components/ui/fancy-button"

function SuggestionGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="suggestion-group"
      role="group"
      aria-label="Suggestions"
      className={cn(
        "-m-1 flex min-w-0 scroll-fade-x scrollbar-none gap-2 overflow-x-auto overscroll-x-contain p-1",
        className
      )}
      {...props}
    />
  )
}

function Suggestion({
  variant = "outline",
  size = "xs",
  shape = "pill",
  ...props
}: React.ComponentProps<typeof FancyButton>) {
  return <FancyButton variant={variant} size={size} shape={shape} {...props} />
}

export { SuggestionGroup, Suggestion }
