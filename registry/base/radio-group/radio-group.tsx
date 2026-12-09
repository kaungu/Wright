"use client"

// shadcn/ui Radio Group, Base UI build, vega style, with Wright's tokens and text styles.
// Figma: Wright UI Kit — Alpha, Radio groups page (Radio 111:46, RadioGroup 111:81).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/radio-group.tsx, with
//   the cn-* classes from apps/v4/registry/styles/style-vega.css written in.
// Structure and data-slot names are upstream's. Wright changes:
//   item       16, background-primary + border-secondary with the Skeuo/Inset shadow in light and dark; when
//              checked the box stays background-primary and an 8px background-inverse-primary dot appears
//              (upstream fills the whole circle with primary)
//   focus      border-focus + the 3px border-focus-ring · invalid border-negative + border-negative-focus-ring
//   disabled   50%, keyed on data-disabled (Base UI renders the radio as a span)
//   group      gap 12 (vertical); use className="flex gap-6" for Figma's horizontal layout (gap 24)
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "@/lib/utils"

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid gap-3 w-full", className)}
      {...props}
    />
  )
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "border-input bg-background shadow-skeuo-inset aria-invalid:border-destructive focus-visible:border-ring focus-visible:ring-border-focus-ring aria-invalid:ring-border-negative-focus-ring flex size-4 rounded-full focus-visible:ring-3 aria-invalid:ring-3 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:border-input group/radio-group-item peer relative aspect-square shrink-0 border outline-none after:absolute after:-inset-x-3 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex size-4 items-center justify-center"
      >
        <span className="bg-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }
