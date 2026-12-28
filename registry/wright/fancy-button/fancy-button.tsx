// Wright Fancy button: the raised button from the Figma kit (Buttons page, set 49:182), with gradients
// and bevels, built on Base UI. It was Wright's Button until kit v0.32.0; the flat one is `button` now.
// Same API as shadcn's Button (variant, size, render), plus the brand variant, the md and docked
// sizes and a shape prop. Every colour, shadow, size and text style comes from the Wright theme.
// Wright's own components (Dialog, Pagination, Toast …) use this button inside, as in Figma.
//
// Figma → code
//   Variant  default · brand · secondary · outline · ghost · destructive · link → variant
//   Size     X-Small · Small · Medium · Large · Docked                         → size xs · sm · md · lg · docked
//   Shape    Rectangle · Pill → shape="rectangle" · "pill"
//            Square · Circle  → size="icon-xs" … "icon-lg" (with shape="pill" for Circle)
//   State    hover · active · focus-visible · disabled come from the browser. For loading, put a
//            spinner before the label and set disabled, as Figma's loading state does.
//   Icons    On secondary, outline and ghost, icons and the spinner are content-secondary
//            (muted-foreground) in every state. Give an icon a text-* class to change it.
//   Ghost hover is Overlay/hover, which is see-through, so an icon stays visible on a coloured banner.
//   Brand colour (Figma's "8. Brand colour" mode) → data-brand="green" on the button or any parent.
//
// The sheens, glints and the hairline edge are the `button-*` utilities this item adds to your CSS.
// On default and brand, the soft glow in the top left is pinned to the corner: --button-glow (set by
// each size) is twice the height, or the height on icon buttons, so the glow never stretches. A faint
// trail of the same light runs along the rest. If you change the height, change --button-glow too.
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const fancyButtonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 aria-invalid:ring-3 aria-invalid:ring-border-negative-focus-ring [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_[data-slot=spinner]]:text-current",
  {
    variants: {
      variant: {
        default:
          "button-default button-hairline text-primary-foreground shadow-bevel-primary hover:button-default-hover active:button-default-pressed active:shadow-bevel-primary-pressed active:before:hidden focus-visible:button-focus-default",
        brand:
          "button-brand button-hairline text-(--brand-content) shadow-bevel-brand hover:button-brand-hover hover:shadow-skeuo-brand active:button-brand-pressed active:shadow-bevel-brand-pressed active:before:hidden focus-visible:button-focus-brand",
        secondary:
          "button-secondary button-hairline text-foreground shadow-bevel-secondary hover:button-secondary-flat hover:shadow-bevel-secondary-hover hover:before:hidden active:button-secondary-flat active:shadow-bevel-secondary-pressed active:before:hidden focus-visible:button-focus-secondary [&_svg:not([class*='text-'])]:text-muted-foreground [&_[data-slot=spinner]]:text-muted-foreground",
        outline:
          "button-outline border border-input bg-background text-foreground shadow-bevel-outline hover:bg-accent active:bg-accent active:bg-none active:shadow-bevel-outline-pressed focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-border-focus-ring [&_svg:not([class*='text-'])]:text-muted-foreground [&_[data-slot=spinner]]:text-muted-foreground",
        ghost:
          "text-foreground hover:bg-(--overlay-hover) active:bg-(--overlay-hover) focus-visible:ring-3 focus-visible:ring-border-focus-ring [&_svg:not([class*='text-'])]:text-muted-foreground [&_[data-slot=spinner]]:text-muted-foreground",
        destructive:
          "button-destructive bg-background-negative text-content-on-color shadow-skeuo-destructive hover:button-destructive-hover active:bg-none active:shadow-skeuo-destructive-pressed focus-visible:button-focus-destructive",
        link: "text-foreground underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-border-focus-ring",
      },
      size: {
        xs: "h-7 [--button-glow:--spacing(14)] gap-1 rounded-md px-2 text-label-xs [&_svg:not([class*='size-'])]:size-3 [&_[data-slot=spinner]]:size-3",
        sm: "h-9 [--button-glow:--spacing(18)] gap-2 rounded-lg px-4 text-label-sm [&_svg:not([class*='size-'])]:size-4",
        md: "h-12 [--button-glow:--spacing(24)] gap-2 rounded-xl px-5 text-label-md [&_svg:not([class*='size-'])]:size-5 [&_[data-slot=spinner]]:size-5",
        lg: "h-14 [--button-glow:--spacing(28)] gap-2 rounded-xl px-6 text-label-lg [&_svg:not([class*='size-'])]:size-6 [&_[data-slot=spinner]]:size-6",
        docked:
          "h-14 [--button-glow:--spacing(28)] w-full gap-2 rounded-xl px-6 text-label-lg [&_svg:not([class*='size-'])]:size-6 [&_[data-slot=spinner]]:size-6",
        "icon-xs": "size-7 [--button-glow:--spacing(7)] rounded-md [&_svg:not([class*='size-'])]:size-3 [&_[data-slot=spinner]]:size-3",
        "icon-sm": "size-9 [--button-glow:--spacing(9)] rounded-lg [&_svg:not([class*='size-'])]:size-4",
        "icon-md": "size-12 [--button-glow:--spacing(12)] rounded-xl [&_svg:not([class*='size-'])]:size-5 [&_[data-slot=spinner]]:size-5",
        "icon-lg": "size-14 [--button-glow:--spacing(14)] rounded-xl [&_svg:not([class*='size-'])]:size-6 [&_[data-slot=spinner]]:size-6",
        // shadcn's names, kept so shadcn examples work: default is Small, icon is Small Square.
        default: "h-9 [--button-glow:--spacing(18)] gap-2 rounded-lg px-4 text-label-sm [&_svg:not([class*='size-'])]:size-4",
        icon: "size-9 [--button-glow:--spacing(9)] rounded-lg [&_svg:not([class*='size-'])]:size-4",
      },
      shape: {
        rectangle: "",
        pill: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "sm",
      shape: "rectangle",
    },
  }
)

function FancyButton({
  className,
  variant = "default",
  size = "sm",
  shape = "rectangle",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof fancyButtonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(fancyButtonVariants({ variant, size, shape, className }))}
      {...props}
    />
  )
}

export { FancyButton, fancyButtonVariants }
