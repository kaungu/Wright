// Wright Button: the flat Button from the Figma kit (Buttons page, set 2863:8792), built on Base UI.
// Based on shadcn's Button, with the same API (variant, size, render), plus the brand variant, the md
// and docked sizes and a shape prop. Same sizes, shapes and states as the Fancy button, without the
// gradients and bevels. For the raised look, use `fancy-button`.
//
// Figma → code
//   Variant  neutral → variant="default", shadcn's name for it. brand · secondary · outline · ghost ·
//            destructive · link → variant
//   Size     X-Small · Small · Medium · Large · Docked                         → size xs · sm · md · lg · docked
//   Shape    Rectangle · Pill → shape="rectangle" · "pill"
//            Square · Circle  → size="icon-xs" … "icon-lg" (with shape="pill" for Circle)
//   State    hover · active · focus-visible · disabled come from the browser. For loading, put a
//            spinner before the label and set disabled, as Figma's loading state does.
//   Icons    On secondary, outline and ghost, icons and the spinner are content-secondary
//            (muted-foreground) in every state. Give an icon a text-* class to change it.
//   Intent   default and secondary are pinned to Neutral and destructive to Danger, so a parent's
//            Intent (an Alert, a Banner) doesn't recolour them. Set data-intent on the button itself
//            for another one, such as data-intent="success".
//   Brand colour (Figma's "8. Brand colour" mode) → data-brand="green" on the button or any parent.
//
// Destructive is solid red with white text. shadcn's is a light red tint; the difference is on purpose.
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none [font-feature-settings:'ss02','ss03'] data-disabled:pointer-events-none data-disabled:opacity-50 aria-invalid:ring-3 aria-invalid:ring-border-negative-focus-ring [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_[data-slot=spinner]]:text-current",
  {
    variants: {
      // Hover and pressed lay a see-through colour over the fill, as in Figma. The gradient is one flat
      // colour, there from the start (transparent) so it fades in and out.
      variant: {
        default:
          "bg-intent-solid bg-linear-to-b from-transparent to-transparent text-intent-solid-foreground hover:from-(--overlay-hover-solid) hover:to-(--overlay-hover-solid) active:from-(--overlay-hover-solid) active:to-(--overlay-hover-solid) focus-visible:ring-3 focus-visible:ring-border-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        brand:
          "bg-(--brand-solid) bg-linear-to-b from-transparent to-transparent text-(--brand-content) hover:from-black/12 hover:to-black/12 active:from-black/12 active:to-black/12 focus-visible:ring-3 focus-visible:ring-border-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        secondary:
          "bg-intent-subtle bg-linear-to-b from-transparent to-transparent text-foreground hover:from-(--overlay-hover) hover:to-(--overlay-hover) active:from-(--overlay-hover) active:to-(--overlay-hover) focus-visible:ring-3 focus-visible:ring-border-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg:not([class*='text-'])]:text-muted-foreground [&_[data-slot=spinner]]:text-muted-foreground",
        outline:
          "border border-input bg-background bg-linear-to-b from-transparent to-transparent text-foreground hover:from-(--overlay-hover) hover:to-(--overlay-hover) active:from-(--overlay-hover) active:to-(--overlay-hover) focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-border-focus-ring [&_svg:not([class*='text-'])]:text-muted-foreground [&_[data-slot=spinner]]:text-muted-foreground",
        ghost:
          "text-foreground hover:bg-(--overlay-hover) active:bg-(--overlay-hover) focus-visible:ring-3 focus-visible:ring-border-focus-ring [&_svg:not([class*='text-'])]:text-muted-foreground [&_[data-slot=spinner]]:text-muted-foreground",
        destructive:
          "bg-intent-solid bg-linear-to-b from-transparent to-transparent text-intent-solid-foreground hover:from-black/12 hover:to-black/12 active:from-black/12 active:to-black/12 focus-visible:ring-3 focus-visible:ring-border-negative-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        link: "text-foreground underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-border-focus-ring",
      },
      size: {
        xs: "h-7 gap-1 rounded-md px-2 text-label-xs [&_svg:not([class*='size-'])]:size-3 [&_[data-slot=spinner]]:size-3",
        sm: "h-9 gap-2 rounded-lg px-4 text-label-sm [&_svg:not([class*='size-'])]:size-4",
        md: "h-12 gap-2 rounded-xl px-5 text-label-md [&_svg:not([class*='size-'])]:size-5 [&_[data-slot=spinner]]:size-5",
        lg: "h-14 gap-2 rounded-xl px-6 text-label-lg [&_svg:not([class*='size-'])]:size-6 [&_[data-slot=spinner]]:size-6",
        docked:
          "h-14 w-full gap-2 rounded-xl px-6 text-label-lg [&_svg:not([class*='size-'])]:size-6 [&_[data-slot=spinner]]:size-6",
        "icon-xs": "size-7 rounded-md [&_svg:not([class*='size-'])]:size-3 [&_[data-slot=spinner]]:size-3",
        "icon-sm": "size-9 rounded-lg [&_svg:not([class*='size-'])]:size-4",
        "icon-md": "size-12 rounded-xl [&_svg:not([class*='size-'])]:size-5 [&_[data-slot=spinner]]:size-5",
        "icon-lg": "size-14 rounded-xl [&_svg:not([class*='size-'])]:size-6 [&_[data-slot=spinner]]:size-6",
        // shadcn's names, kept so shadcn examples work: default is Small, icon is Small Square.
        default: "h-9 gap-2 rounded-lg px-4 text-label-sm [&_svg:not([class*='size-'])]:size-4",
        icon: "size-9 rounded-lg [&_svg:not([class*='size-'])]:size-4",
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

// The Intent each variant is pinned to in Figma. The others follow their parent.
const intents: Partial<Record<string, string>> = { default: "neutral", secondary: "neutral", destructive: "danger" }

function Button({
  className,
  variant = "default",
  size = "sm",
  shape = "rectangle",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-intent={intents[variant ?? "default"]}
      className={cn(buttonVariants({ variant, size, shape, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
