// Wright Fancy banner: the boxed banner from the Figma kit (Banners page, component set 2840:3362),
// for launches and news on marketing pages. Flat colour, a thin ring and a soft shadow.
// Same parts and layouts as Banner; for Success, Warning, Danger and other status, use Banner.
//
// Figma → code
//   Variant  default · brand · outline → variant
//            default is charcoal in light and dark, because it is always in dark mode (so is brand).
//   Brand colour (8. Brand colour mode) → data-brand="green" on the Fancy banner. Only brand uses it.
//   Intent (5. Intent mode)             → data-intent on the Fancy banner. It colours only the icon,
//            on default and outline. On brand the icon is always white.
//   default and brand start a dark mode of their own, which resets the brand colour and the intent,
//   so set those two on the banner itself and not on a parent.
//
// Leave 8 (mx-2 mt-2) between it and the edges of the page, and don't clip the element around it,
// so the shadow shows. The close button is optional, and off in Figma to start with.
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { bannerLayoutVariants } from "@/components/ui/banner"

const fancyBannerVariants = cva("rounded-lg shadow-fancy-raised after:border", {
  variants: {
    variant: {
      default:
        "dark bg-muted text-foreground after:border-black/10 *:data-[variant=ghost]:text-muted-foreground *:[svg]:text-intent-subtle-foreground",
      // The middle fifth (45% to 65%) of the brand button's gradient, so it looks almost flat.
      brand:
        "dark bg-[linear-gradient(to_bottom_in_srgb,var(--brand-sheen-start)_-225%,var(--brand-sheen-end)_275%)] text-(--brand-content) after:border-black/10 *:data-[variant=ghost]:hover:bg-current/10 *:data-[variant=ghost]:active:bg-current/10",
      outline:
        "bg-card text-foreground after:border-input *:data-[variant=ghost]:text-muted-foreground *:[svg]:text-intent-subtle-foreground",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

function FancyBanner({
  className,
  variant = "default",
  layout = "centered",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof fancyBannerVariants> &
  VariantProps<typeof bannerLayoutVariants>) {
  return (
    <div
      data-slot="fancy-banner"
      data-variant={variant}
      data-layout={layout}
      className={cn(bannerLayoutVariants({ layout }), fancyBannerVariants({ variant }), className)}
      {...props}
    />
  )
}

export { FancyBanner }
