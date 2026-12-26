"use client"

// shadcn/ui Input Group, Base UI build, vega style, with Wright's tokens and text styles.
// Figma: Wright UI Kit — Alpha, Input groups page (InputGroup 2207:1964, InputGroup.Addon 2207:1382,
//   InputGroup.Button 2207:1333, InputGroup.Text 2207:1299).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/input-group.tsx, with the
//   cn-input-group-* classes from apps/v4/registry/styles/style-vega.css written in.
// Wright changes classes only:
//   group      the Input look: Control/control-height, radius-lg, background-primary, border-secondary,
//              Skeuo/Inset; focus border-focus + border-focus-ring, invalid border-negative + its ring
//   addon      4. Paragraph/Small in content-secondary (upstream: text-sm font-medium); a button or kbd in
//              an inline addon keeps the full 8px inset (upstream pulls it 4px towards the edge)
//   kbd        keeps its own radius-sm (upstream squares it to radius minus 5px)
//   button     xs 24 · radius-xs · 3. Label/Small · 12px icon, sm 32 · radius-md, icon-xs 24 (12px icon), icon-sm 32;
//              upstream's 5px xs radius and 14px xs icon move onto the 4-step scale (Ryan, 7 Dec)
//   text       4. Paragraph/Small in content-secondary
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

import { FancyButton } from "@/components/ui/fancy-button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "group/input-group border-input bg-background has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:border-ring has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:ring-border-focus-ring has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:ring-border-negative-focus-ring has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:border-destructive h-(--control-height) rounded-lg border shadow-skeuo-inset transition-[color,box-shadow] in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:ring-3 has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:ring-3 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5 relative flex w-full min-w-0 items-center outline-none has-[>textarea]:h-auto",
        className
      )}
      {...props}
    />
  )
}

const inputGroupAddonVariants = cva(
  "text-muted-foreground h-auto gap-2 py-1.5 text-paragraph-sm group-data-[disabled=true]/input-group:opacity-50 [&>svg:not([class*='size-'])]:size-4 flex cursor-text items-center justify-center select-none",
  {
    variants: {
      align: {
        "inline-start": "pl-2 order-first",
        "inline-end": "pr-2 order-last",
        "block-start":
          "px-2.5 pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2 order-first w-full justify-start",
        "block-end":
          "px-2.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2 order-last w-full justify-start",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  }
)

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus()
      }}
      {...props}
    />
  )
}

const inputGroupButtonVariants = cva(
  "gap-2 text-label-sm flex items-center shadow-none",
  {
    variants: {
      size: {
        xs: "h-6 gap-1 rounded-xs px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1 rounded-md px-2.5",
        "icon-xs": "size-6 rounded-xs p-0 has-[>svg]:p-0 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8 rounded-md p-0 has-[>svg]:p-0",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  }
)

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof FancyButton>, "size" | "type"> &
  VariantProps<typeof inputGroupButtonVariants> & {
    type?: "button" | "submit" | "reset"
  }) {
  return (
    <FancyButton
      type={type}
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  )
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "text-muted-foreground gap-2 text-paragraph-sm [&_svg:not([class*='size-'])]:size-4 flex items-center [&_svg]:pointer-events-none",
        className
      )}
      {...props}
    />
  )
}

function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn("rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent flex-1", className)}
      {...props}
    />
  )
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn("rounded-none border-0 bg-transparent py-2 shadow-none ring-0 focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent flex-1 resize-none", className)}
      {...props}
    />
  )
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
}
