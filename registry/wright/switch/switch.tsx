"use client"

// shadcn/ui Switch, Base UI build, vega style, with Wright's switch tokens and the Figma kit's four properties.
// Figma: Wright UI Kit — Alpha, Switches page (Switch 113:50).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/switch.tsx (vega style).
// Same element, data-slot names and size prop as upstream. Figma property → prop:
//   Type      default · brand        → theme="default" | "brand"   (sets data-switch-theme, the 7. Switch mode)
//   Style     classic · skeuomorphic → variant="classic" | "skeuomorphic"
//   Thumb     circle · oval          → thumb="circle" | "oval"     (oval is a capsule on a wider track)
//   Size      Small · X Small        → size="default" | "sm"       (32 × 18 and 24 × 14; oval 40 × 18 and 30 × 14)
//   Checked, State                   → checked / defaultChecked, keyboard focus, disabled
// Classic: Switch/track-off or track-on with Skeuo/Inset, a flat thumb in Switch/thumb-off or thumb-on.
// Skeuomorphic: an inset track (Switch/skeuo-track-off; when on, the Switch/sheen-on radial sheen with a white
// gloss), a raised gradient thumb (Switch/skeuo-thumb-top → bottom). Its shadows are in this item's CSS
// (switch-skeuo), built from the Switch tokens and --effect-shadow. Focus: border-focus + the 3px
// border-focus-ring. The thumb travels 14px (Small) or 10px (X Small) for both shapes, as in Figma.
import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const switchVariants = cva(
  "focus-visible:border-ring focus-visible:ring-border-focus-ring aria-invalid:ring-border-negative-focus-ring aria-invalid:border-destructive shrink-0 rounded-full border border-transparent focus-visible:ring-3 aria-invalid:ring-3 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:border-transparent peer group/switch relative inline-flex items-center transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  {
    variants: {
      variant: {
        classic: "data-checked:bg-(--switch-track-on) data-unchecked:bg-(--switch-track-off) shadow-skeuo-inset",
        skeuomorphic: "switch-skeuo",
      },
      thumb: { circle: "", oval: "" },
      size: { default: "h-4.5", sm: "h-3.5" },
    },
    compoundVariants: [
      { thumb: "circle", size: "default", className: "w-8" },
      { thumb: "circle", size: "sm", className: "w-6" },
      { thumb: "oval", size: "default", className: "w-10" },
      { thumb: "oval", size: "sm", className: "w-[30px]" },
    ],
    defaultVariants: { variant: "classic", thumb: "circle", size: "default" },
  }
)

const thumbVariants = cva(
  "rounded-full pointer-events-none block ring-0 transition-transform data-unchecked:translate-x-0",
  {
    variants: {
      variant: {
        classic: "data-checked:bg-(--switch-thumb-on) data-unchecked:bg-(--switch-thumb-off)",
        skeuomorphic: "",
      },
      thumb: { circle: "", oval: "" },
      size: { default: "data-checked:translate-x-3.5", sm: "data-checked:translate-x-2.5" },
    },
    compoundVariants: [
      { thumb: "circle", size: "default", className: "size-4" },
      { thumb: "circle", size: "sm", className: "size-3" },
      { thumb: "oval", size: "default", className: "h-4 w-6" },
      { thumb: "oval", size: "sm", className: "h-3 w-4.5" },
    ],
    defaultVariants: { variant: "classic", thumb: "circle", size: "default" },
  }
)

function Switch({
  className,
  size = "default",
  variant = "classic",
  thumb = "circle",
  theme = "default",
  ...props
}: SwitchPrimitive.Root.Props &
  VariantProps<typeof switchVariants> & {
    theme?: "default" | "brand"
  }) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      data-variant={variant}
      data-thumb={thumb}
      data-switch-theme={theme}
      className={cn(switchVariants({ variant, thumb, size }), className)}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={thumbVariants({ variant, thumb, size })}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch, switchVariants }
