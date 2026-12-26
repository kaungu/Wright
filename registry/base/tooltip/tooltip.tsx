"use client"

// shadcn/ui Tooltip, Base UI build, vega style, restyled with Wright tokens.
// Figma: Wright UI Kit — Alpha, Tooltips page (Tooltip.Popup set 177:20).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026)
//   apps/v4/registry/bases/base/ui/tooltip.tsx, with the cn-tooltip-* classes from
//   apps/v4/registry/styles/style-vega.css written in, as shadcn's build does for base-vega.
// Structure, parts, props and data-slot names are upstream's. Wright changes classes only:
//   text-xs → text-label-xs (Figma 3. Label/X Small)
// Everything else already matches the Figma tokens: bg-foreground and text-background
// (Tooltip/background and /content), rounded-md (radius-md), px-3 py-1.5 (spacing-lg, spacing-sm),
// and, with a Kbd inside, gap-1.5 and pr-1.5 (spacing-sm), which is Figma's Shortcut property.
// Wright addition, not in shadcn: TooltipContent takes `anchor` and `collisionBoundary`, so one tooltip can
// serve a whole grid (the Emoji picker moves it from emoji to emoji and keeps it inside the popup). Both are
// Base UI's own Positioner props, passed through. Keep them when porting an upstream change.
// sideOffset 4 is spacing-xs, the gap Figma builds into the popup (Ryan, 9 Dec 2026). Base UI positions
// the popup in JS, so the prop takes the token's number, not a CSS variable.
//
// Figma → code
//   Side   top · right · bottom · left → <TooltipContent side="top">
//   Text                               → the children
//   Shortcut on, Kbd slot              → a <Kbd> or <KbdGroup> after the text:
//                                        <TooltipContent>Print document <KbdGroup><Kbd>⌘</Kbd><Kbd>P</Kbd></KbdGroup></TooltipContent>
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

function TooltipProvider({
  delay = 0,
  ...props
}: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delay={delay}
      {...props}
    />
  )
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  anchor,
  collisionBoundary,
  side = "top",
  sideOffset = 4, // spacing-xs
  align = "center",
  alignOffset = 0,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  > & {
    /** Wright addition, not in shadcn. The element the tooltip points at. Default: the trigger. */
    anchor?: TooltipPrimitive.Positioner.Props["anchor"]
    /** Wright addition, not in shadcn. The area the tooltip stays inside. Default: the screen. */
    collisionBoundary?: TooltipPrimitive.Positioner.Props["collisionBoundary"]
  }) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        anchor={anchor}
        collisionBoundary={collisionBoundary}
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-label-xs has-data-[slot=kbd]:pr-1.5 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-[side=inline-start]:slide-in-from-right-2 data-[side=inline-end]:slide-in-from-left-2 z-50 w-fit max-w-xs origin-(--transform-origin) bg-foreground text-background",
            className
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow className="size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] data-[side=inline-end]:top-1/2! data-[side=inline-end]:-left-1 data-[side=inline-end]:-translate-y-1/2 data-[side=inline-start]:top-1/2! data-[side=inline-start]:-right-1 data-[side=inline-start]:-translate-y-1/2 z-50 bg-foreground fill-foreground data-[side=bottom]:top-1 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
