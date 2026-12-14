"use client"

// shadcn/ui Collapsible, Base UI build, vega style: upstream as it is.
// Figma: Wright UI Kit — Alpha, Collapsibles page (Collapsible 2463:1888, State Closed | Open).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026)
//   apps/v4/registry/bases/base/ui/collapsible.tsx (vega adds no classes of its own).
// No Wright changes: Collapsible is behaviour only. The Figma look (a Label Strong/Small header with a
// ghost icon-sm Button as the trigger, and bordered rows 8 apart) is built from Wright parts in the
// example, as shadcn's docs do.
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"

function Collapsible({ ...props }: CollapsiblePrimitive.Root.Props) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />
}

function CollapsibleTrigger({ ...props }: CollapsiblePrimitive.Trigger.Props) {
  return (
    <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />
  )
}

function CollapsibleContent({ ...props }: CollapsiblePrimitive.Panel.Props) {
  return (
    <CollapsiblePrimitive.Panel data-slot="collapsible-content" {...props} />
  )
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
