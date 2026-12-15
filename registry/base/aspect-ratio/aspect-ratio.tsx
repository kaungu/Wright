// shadcn/ui Aspect Ratio, Base UI build, unchanged.
// Figma: Wright UI Kit — Alpha, Aspect ratios page (AspectRatio 2514:2475, Ratio 16:9 | 4:3 | 1:1 | 9:16).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/aspect-ratio.tsx.
// It only sets the shape. The Figma tile (background-tertiary, radius-lg) is the docs example:
//   className="rounded-lg bg-muted".
import { cn } from "@/lib/utils"

function AspectRatio({
  ratio,
  className,
  ...props
}: React.ComponentProps<"div"> & { ratio: number }) {
  return (
    <div
      data-slot="aspect-ratio"
      style={
        {
          "--ratio": ratio,
        } as React.CSSProperties
      }
      className={cn("relative aspect-(--ratio)", className)}
      {...props}
    />
  )
}

export { AspectRatio }
