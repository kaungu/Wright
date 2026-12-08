"use client"

// shadcn/ui Checkbox, Base UI build, vega style, with Wright's tokens, focus ring and indeterminate icon.
// Figma: Wright UI Kit — Alpha, Checkboxes page (Checkbox 109:78).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/checkbox.tsx, with the
//   cn-checkbox classes from apps/v4/registry/styles/style-vega.css written in.
// Structure and data-slot names are upstream's. Wright changes:
//   box        16, radius-xs (4), background-primary + border-secondary (border-input) with the Skeuo/Inset
//              shadow, in light and dark (upstream tints the dark box with input/30 and uses shadow-xs)
//   checked    background-inverse-primary fill and border, a 14px check in content-inverse-primary, no shadow
//   indeterminate  the same fill with a minus icon (Figma's Indeterminate); upstream shows the check
//   focus      border-focus + the 3px border-focus-ring (upstream: ring/50)
//   invalid    border-negative + the 3px border-negative-focus-ring, also when checked (upstream keeps a
//              primary border when checked)
//   disabled   opacity 50%, keyed on data-disabled: the Base UI root is a span, so upstream's disabled: never
//              matches
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "@/lib/utils"

import { CheckIcon, MinusIcon } from "lucide-react"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "group/checkbox border-input bg-background shadow-skeuo-inset data-checked:bg-primary data-checked:text-primary-foreground data-checked:border-primary data-checked:shadow-none data-indeterminate:bg-primary data-indeterminate:text-primary-foreground data-indeterminate:border-primary data-indeterminate:shadow-none aria-invalid:border-destructive focus-visible:border-ring focus-visible:ring-border-focus-ring aria-invalid:ring-border-negative-focus-ring flex size-4 items-center justify-center rounded-xs border transition-shadow group-has-disabled/field:opacity-50 focus-visible:ring-3 aria-invalid:ring-3 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input group-has-[:focus-visible]/field-label:data-checked:border-primary peer relative shrink-0 outline-none after:absolute after:-inset-x-3 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="[&>svg]:size-3.5 grid place-content-center text-current transition-none"
      >
        <CheckIcon className="group-data-indeterminate/checkbox:hidden" />
        <MinusIcon className="hidden group-data-indeterminate/checkbox:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
