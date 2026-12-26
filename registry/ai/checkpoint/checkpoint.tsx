"use client"

// Checkpoint from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Checkpoint page (Checkpoint 2712:2411).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/checkpoint-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   a Marker separator with 12 between the lines, the label and the button
//   onRestore   adds Restore, an X Small outline pill. Leave it out on the current checkpoint
import * as React from "react"
import { cn } from "@/lib/utils"

import { FancyButton } from "@/components/ui/fancy-button"
import { Marker, MarkerContent } from "@/components/ui/marker"

function Checkpoint({
  label,
  restoreLabel = "Restore",
  onRestore,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Marker>, "variant" | "children"> & {
  label: string
  restoreLabel?: string
  onRestore?: () => void
}) {
  return (
    <Marker variant="separator" className={cn("gap-3", className)} {...props}>
      <MarkerContent>{label}</MarkerContent>
      {onRestore && (
        <FancyButton
          variant="outline"
          size="xs"
          shape="pill"
          aria-label={`${restoreLabel} to ${label}`}
          onClick={() => onRestore()}
        >
          {restoreLabel}
        </FancyButton>
      )}
    </Marker>
  )
}

export { Checkpoint }
