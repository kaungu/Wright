// shadcn/ui Kbd, Base UI build, vega style, restyled with Wright tokens.
// Figma: Wright UI Kit — Alpha, Kbd page (Kbd set 2164:1619, Kbd.Group 2167:1451).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026)
//   apps/v4/registry/bases/base/ui/kbd.tsx, with the cn-kbd and cn-kbd-group classes from
//   apps/v4/registry/styles/style-vega.css written in, as shadcn's build does for base-vega.
// Structure, parts and data-slot names are upstream's. Wright changes classes only:
//   text-xs font-medium                                → text-label-xs (Figma 3. Label/X Small). font-sans stays:
//                                                         it is Satoshi in Wright, and kbd elements default to mono
//   in a tooltip: bg-background/20, dark:bg-background/10 → bg-(--kbd-tooltip-background)
//                                                         (Figma Kbd/tooltip-background: white 20% light,
//                                                         neutral-950 10% dark, the same values as one token)
// Everything else already matches the Figma tokens: h-5 and min-w-5 (20), px-1 and gap-1 (4), rounded-sm
// (radius-sm), bg-muted (background-tertiary), text-muted-foreground (content-secondary), and
// text-background on a tooltip (Tooltip/content).
import { cn } from "@/lib/utils"

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "bg-muted text-muted-foreground in-data-[slot=tooltip-content]:bg-(--kbd-tooltip-background) in-data-[slot=tooltip-content]:text-background h-5 w-fit min-w-5 gap-1 rounded-sm px-1 font-sans text-label-xs [&_svg:not([class*='size-'])]:size-3 pointer-events-none inline-flex items-center justify-center select-none",
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("gap-1 inline-flex items-center", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
