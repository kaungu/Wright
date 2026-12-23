// shadcn/ui Skeleton with Wright's token and the Figma kit's three shapes.
// Figma: Wright UI Kit — Alpha, Progress indicators page (Skeleton 2141:1177, Shape line | block | circle).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/skeleton.tsx (vega style).
// Same element and data-slot as upstream, plus a shape prop for Figma's Shape:
//   line    16 tall, radius-md (8): a line of text. Upstream's look (rounded-md) at the kit's height
//   block   128 tall, radius-lg (10): an image, card or chart
//   circle  36, fully round: an avatar
// Also added to upstream, as the Figma page's Accessibility frame asks: aria-hidden, because a skeleton is
// decorative and the loading region announces itself, and no pulse when people ask for reduced motion.
// Fill background-tertiary (bg-muted) and upstream's pulse. Width (and any other size) comes from className.
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const skeletonVariants = cva("bg-muted animate-pulse motion-reduce:animate-none", {
  variants: {
    shape: {
      line: "h-4 rounded-md",
      block: "h-32 rounded-lg",
      circle: "size-9 rounded-full",
    },
  },
  defaultVariants: { shape: "line" },
})

function Skeleton({
  className,
  shape = "line",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof skeletonVariants>) {
  return (
    <div
      data-slot="skeleton"
      data-shape={shape}
      aria-hidden="true"
      className={cn(skeletonVariants({ shape }), className)}
      {...props}
    />
  )
}

export { Skeleton, skeletonVariants }
