"use client"

// Confirmation from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Confirmation page (Confirmation 2712:2588).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/confirmation-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   requested   an outline Item with Deny and Approve, because a question isn't activity
//   the rest    one Trace line: Running, Ran, Denied or Failed to run
//   action      what is being asked for, such as rm -rf dist; title replaces the words around it
import * as React from "react"
import { TerminalIcon } from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import {
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

const answers = {
  running: "Running",
  approved: "Ran",
  denied: "Denied",
  failed: "Failed to run",
}

function Confirmation({
  status = "requested",
  action,
  title,
  description,
  icon = <TerminalIcon />,
  denyLabel = "Deny",
  approveLabel = "Approve",
  onDeny,
  onApprove,
  ...props
}: Omit<React.ComponentProps<typeof Item>, "title" | "children"> & {
  status?: "requested" | "running" | "approved" | "denied" | "failed"
  action?: string
  title?: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  denyLabel?: string
  approveLabel?: string
  onDeny?: () => void
  onApprove?: () => void
}) {
  if (status !== "requested") {
    return (
      <TraceLine
        status={
          status === "running"
            ? "running"
            : status === "failed"
              ? "error"
              : undefined
        }
      >
        <TraceIcon>{icon}</TraceIcon>
        <TraceTitle>{title ?? `${answers[status]} ${action}`}</TraceTitle>
      </TraceLine>
    )
  }

  return (
    <Item data-slot="confirmation" variant="outline" size="sm" {...props}>
      <ItemMedia variant="icon">{icon}</ItemMedia>
      <ItemContent>
        <ItemTitle>{title ?? `Run ${action}?`}</ItemTitle>
        {description && <ItemDescription>{description}</ItemDescription>}
      </ItemContent>
      <ItemActions>
        <FancyButton variant="outline" size="sm" onClick={() => onDeny?.()}>
          {denyLabel}
        </FancyButton>
        <FancyButton size="sm" onClick={() => onApprove?.()}>
          {approveLabel}
        </FancyButton>
      </ItemActions>
    </Item>
  )
}

export { Confirmation }
