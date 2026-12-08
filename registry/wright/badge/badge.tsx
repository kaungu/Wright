// Wright Badge: shadcn's Badge (Base UI, vega style) with the Figma kit's variants, sizes and Intent colours.
// Figma: Wright UI Kit — Alpha, Badges page (Badge set 95:14, Status dot 499:369).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/badge.tsx, with
//   the cn-badge-* classes from apps/v4/registry/styles/style-vega.css written in.
// Structure (useRender, render prop, data-slot="badge") is upstream's. Wright changes:
//   Variant subtle (default) · solid · outline → variant. Colour comes from Intent, not the variant:
//           set data-intent="neutral" | "brand" | "success" | "warning" | "danger" (neutral when unset).
//           shadcn's names still work: default = solid, secondary = subtle, destructive = subtle + Danger.
//           shadcn's ghost and link badges aren't in the kit, so they're not here.
//   Size    X Small 22 · Small 24 · Medium 28 · Large 32 → size="xs" (default) | "sm" | "md" | "lg",
//           with the Badge tokens for padding, gap and icon size, and Label X Small → Large text.
//   Dot     BadgeDot is Figma's Status dot (6px; 8px in Medium and Large). It takes the badge's colour,
//           or its own with data-intent; in a solid badge it takes the badge's text colour.
//   Focus   the Wright focus ring (border-focus-ring) instead of ring/50.
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden rounded-full border border-transparent py-0.5 whitespace-nowrap transition-all focus-visible:ring-3 focus-visible:ring-border-focus-ring aria-invalid:ring-3 aria-invalid:ring-border-negative-focus-ring [&>svg]:pointer-events-none",
  {
    variants: {
      variant: {
        subtle: "bg-intent-subtle text-intent-subtle-foreground",
        solid: "bg-intent-solid text-intent-solid-foreground",
        outline: "border-intent-border text-intent-subtle-foreground",
      },
      size: {
        xs: "h-5.5 gap-1 px-2 text-label-xs [&>svg]:size-3!",
        sm: "h-6 gap-1 px-2.5 text-label-sm [&>svg]:size-3.5!",
        md: "h-7 gap-1.5 px-3 text-label-md [&>svg]:size-4!",
        lg: "h-8 gap-1.5 px-3.5 text-label-lg [&>svg]:size-5!",
      },
    },
    defaultVariants: {
      variant: "subtle",
      size: "xs",
    },
  }
)

// shadcn's variant names, mapped onto the kit's.
const aliases = {
  default: { variant: "solid", intent: undefined },
  secondary: { variant: "subtle", intent: undefined },
  destructive: { variant: "subtle", intent: "danger" },
} as const

type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]> | keyof typeof aliases

function Badge({
  className,
  variant = "subtle",
  size = "xs",
  render,
  ...props
}: useRender.ComponentProps<"span"> &
  Omit<VariantProps<typeof badgeVariants>, "variant"> & { variant?: BadgeVariant }) {
  const alias = variant in aliases ? aliases[variant as keyof typeof aliases] : null
  const look = alias ? alias.variant : (variant as "subtle" | "solid" | "outline")
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant: look, size }), className),
        ...(alias?.intent ? { "data-intent": alias.intent } : null),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant: look,
      size,
    },
  })
}

function BadgeDot({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge-dot"
      aria-hidden="true"
      className={cn(
        "size-1.5 shrink-0 rounded-full bg-intent-solid group-data-[size=lg]/badge:size-2 group-data-[size=md]/badge:size-2 group-data-[variant=solid]/badge:not-data-intent:bg-intent-solid-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Badge, BadgeDot, badgeVariants }
