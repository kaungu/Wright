// Wright Alert: the Alert from the Figma kit (Alerts page, component set 99:16).
// Same parts, data-slot names and structure as shadcn's Base UI Alert (registry/base/alert).
// Figma has two variants and takes its colour from the Intent variable mode, so this Alert does too:
//   outline (default): card background, opaque border, icon and title in the intent colour,
//                      description in content-secondary (muted-foreground)
//   subtle:            tinted box: intent background, border and text
// Set the intent with data-intent="neutral" | "brand" | "success" | "warning" | "danger" on the Alert
// (or on any parent). Without one, the Alert is Neutral. shadcn's variant="destructive" still works:
// it's the outline look with the Danger intent, as Figma's Configuration table maps it.
// Spacing and type are Figma's tokens: px-4 py-3 (spacing-xl, spacing-lg), icon gap 12 (spacing-lg),
// title gap 2 (spacing-xxs), rounded-lg (radius-lg), 16px icon 2px down, Label/Small title and
// Paragraph/Small description.
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  "group/alert relative grid w-full gap-0.5 rounded-lg border px-4 py-3 text-left has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-3 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        outline:
          "border-border bg-card text-intent-subtle-foreground *:data-[slot=alert-description]:text-muted-foreground",
        subtle: "border-intent-border bg-intent-subtle text-intent-subtle-foreground",
        destructive:
          "border-border bg-card text-intent-subtle-foreground *:data-[slot=alert-description]:text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  }
)

function Alert({
  className,
  variant = "outline",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      data-variant={variant}
      role="alert"
      {...(variant === "destructive" ? { "data-intent": "danger" } : null)}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "text-label-sm group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-paragraph-sm text-balance md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-2.5 right-3", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
