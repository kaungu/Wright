// Wright Featured icon: a glyph on a tile, for empty states, feature lists and notifications. Wright-only (no
// shadcn counterpart).
// Figma: Wright UI Kit — Alpha, Featured icons page (Featured icon 336:220).
//   Variant outline · subtle · solid → variant (as on Badge)
//   Size    X Small 28 · Small 36 · Medium 48 · Large 56 → size xs · sm · md · lg (the Button scale), radius-md,
//           radius-lg, radius-xl, radius-xl; the icon is 16, 20, 24, 28
//   Color   Brand · Neutral → data-intent="brand" | "neutral" (neutral when unset), as on Badge and Alert
// outline: a 1px Featured icon/<Intent>/border inside the tile, the icon in Featured icon/<Intent>/foreground.
// subtle:  a Featured icon/<Intent>/subtle fill, the same icon colour.
// solid:   the Sheen/<Intent> diagonal (135°, start at 30%, end at 80%) under a top-left Featured icon/glint, a 1.5px
//          gradient hairline at 45% (featured-icon-hairline, in this item's CSS), the Bevel/Brand featured or
//          Bevel/Neutral rims, and the icon in content-on-color.
// The tile is decorative, so it is aria-hidden: put the meaning in the text next to it.
// Figma's coin colours (Bitcoin, Ethereum, Solana, Tether) are trading-only and stay in Prometheus.
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const featuredIconVariants = cva(
  "[--fi-subtle:var(--featured-icon-neutral-subtle)] [--fi-foreground:var(--featured-icon-neutral-foreground)] [--fi-border:var(--featured-icon-neutral-border)] [--fi-start:var(--sheen-neutral-start)] [--fi-end:var(--sheen-neutral-end)] data-[intent=brand]:[--fi-subtle:var(--featured-icon-brand-subtle)] data-[intent=brand]:[--fi-foreground:var(--featured-icon-brand-foreground)] data-[intent=brand]:[--fi-border:var(--featured-icon-brand-border)] data-[intent=brand]:[--fi-start:var(--sheen-brand-start)] data-[intent=brand]:[--fi-end:var(--sheen-brand-end)] inline-flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        outline: "border border-(--fi-border) text-(--fi-foreground)",
        subtle: "bg-(--fi-subtle) text-(--fi-foreground)",
        solid:
          "featured-icon-hairline text-content-on-color shadow-bevel-neutral data-[intent=brand]:shadow-bevel-brand-featured [background:radial-gradient(55%_55%_at_25%_20%,var(--featured-icon-glint),transparent),linear-gradient(135deg,var(--fi-start)_30%,var(--fi-end)_80%)]",
      },
      size: {
        xs: "size-7 rounded-md [&_svg:not([class*='size-'])]:size-4",
        sm: "size-9 rounded-lg [&_svg:not([class*='size-'])]:size-5",
        md: "size-12 rounded-xl [&_svg:not([class*='size-'])]:size-6",
        lg: "size-14 rounded-xl [&_svg:not([class*='size-'])]:size-7",
      },
    },
    defaultVariants: { variant: "subtle", size: "sm" },
  }
)

function FeaturedIcon({
  className,
  variant = "subtle",
  size = "sm",
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof featuredIconVariants>) {
  return (
    <span
      data-slot="featured-icon"
      data-variant={variant}
      data-size={size}
      aria-hidden
      className={cn(featuredIconVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { FeaturedIcon, featuredIconVariants }
