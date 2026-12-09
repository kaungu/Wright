// shadcn/ui Slider, Base UI build, vega style, with Wright's tokens and text styles.
// Figma: Wright UI Kit — Alpha, Sliders page (Slider 133:312).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/slider.tsx, with
//   the cn-* classes from apps/v4/registry/styles/style-vega.css written in.
// Structure and data-slot names are upstream's. Wright changes:
//   thumb      background-primary (upstream bg-white, which stays white in dark) with the 1px inverse-primary
//              border and Shadow/SM; hover and keyboard focus add a 4px border-focus-ring (upstream ring/50).
//              Base UI focuses the thumb's hidden input, so focus is has-[:focus-visible]
//   control    min 16 on the cross axis, the thumb's size, so the slider takes 16 in layout as in Figma
//              (Base UI positions the thumb absolutely, so upstream's control is only the track's 6)
//   track      6 tall, background-tertiary; range background-inverse-primary (as upstream)
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "@/lib/utils"

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: SliderPrimitive.Root.Props) {
  const _values = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [min, max]

  return (
    <SliderPrimitive.Root
      className={cn("data-horizontal:w-full data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className="data-horizontal:min-h-4 data-vertical:min-h-40 data-vertical:min-w-4 relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:w-auto data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="bg-muted rounded-full data-horizontal:h-1.5 data-horizontal:w-full data-vertical:h-full data-vertical:w-1.5 relative grow overflow-hidden select-none"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="bg-primary select-none data-horizontal:h-full data-vertical:w-full"
          />
        </SliderPrimitive.Track>
        {Array.from({ length: _values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className="border-primary ring-border-focus-ring size-4 rounded-full border bg-background shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 has-[:focus-visible]:ring-4 focus-visible:outline-hidden block shrink-0 select-none data-disabled:pointer-events-none"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
