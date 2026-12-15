// shadcn/ui Native Select, Base UI build, vega style, with Wright's tokens and text style.
// Figma: Wright UI Kit — Alpha, Native selects page (NativeSelect 2502:2827, Size Default | Small ×
//   State default | focus-visible | disabled | invalid).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/native-select.tsx, with the
//   cn-native-select classes from apps/v4/registry/styles/style-vega.css written in.
// Structure and data-slot names are upstream's. Wright changes classes only, to match the Input:
//   box        36 tall (32 at size sm), radius-lg, padding 12 with room for the chevron (12 + 16 + 8 on the
//              right), background-primary + border-secondary with the Skeuo/Inset shadow in light and dark
//              (upstream: transparent, input/30 in dark, shadow-xs)
//   text       4. Paragraph/Small, content-primary
//   chevron    16px chevron-down in content-secondary, 12 in from the right
//   focus      border-focus + the 3px border-focus-ring; invalid: border-negative + border-negative-focus-ring
//   disabled   the wrapper at 50%
import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default"
}

function NativeSelect({
  className,
  size = "default",
  ...props
}: NativeSelectProps) {
  return (
    <div
      className={cn(
        "group/native-select relative w-fit has-[select:disabled]:opacity-50",
        className
      )}
      data-slot="native-select-wrapper"
      data-size={size}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className="border-input bg-background text-foreground selection:bg-primary selection:text-primary-foreground focus-visible:border-ring focus-visible:ring-border-focus-ring aria-invalid:ring-border-negative-focus-ring aria-invalid:border-destructive h-9 w-full min-w-0 appearance-none rounded-lg border py-0 pr-9 pl-3 text-paragraph-sm shadow-skeuo-inset transition-[color,box-shadow] select-none focus-visible:ring-3 aria-invalid:ring-3 data-[size=sm]:h-8 outline-none disabled:pointer-events-none disabled:cursor-not-allowed"
        {...props}
      />
      <ChevronDownIcon
        className="text-muted-foreground top-1/2 right-3 size-4 -translate-y-1/2 pointer-events-none absolute select-none"
        aria-hidden="true"
        data-slot="native-select-icon"
      />
    </div>
  )
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  )
}

function NativeSelectOptGroup({
  className,
  ...props
}: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  )
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
