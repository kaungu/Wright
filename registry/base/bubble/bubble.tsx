// shadcn/ui Bubble, Base UI build, vega style, with Wright's tokens and text styles.
// Figma: Wright UI Kit — Alpha, Bubbles page (Bubble 2305:1724, Bubble.Reactions 2708:2272,
//   Bubble.Group 2708:2367).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/registry/bases/base/ui/bubble.tsx, with the
//   cn-bubble-* classes from apps/v4/registry/styles/style-vega.css written in.
// Structure, props and data-slot names are upstream's. Wright changes classes only:
//   content    radius-2xl, 12 × 8 padding, 4. Paragraph/Small
//   colours    background-inverse-primary, -secondary, -tertiary, -brand-light, -primary with an inside
//              border-opaque line, none, or background-negative-light with content-negative. Upstream mixes
//              the tinted and hover colours; these are tokens, so muted, tinted and destructive bubbles
//              used as a button keep their colour on hover and rely on the cursor and the focus ring
//   reactions  a 24 pill on background-tertiary with a 2px background-primary ring, 4. Paragraph/X Small
import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

function BubbleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bubble-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  )
}

const bubbleVariants = cva(
  "group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full",
  {
    variants: {
      variant: {
        default: "*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-primary-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-primary/80",
        secondary: "*:data-[slot=bubble-content]:bg-background-secondary [&>[data-slot=bubble-content]:is(button,a):hover]:bg-accent",
        muted: "*:data-[slot=bubble-content]:bg-muted",
        tinted: "*:data-[slot=bubble-content]:bg-background-brand-light",
        outline: "*:data-[slot=bubble-content]:bg-background *:data-[slot=bubble-content]:inset-ring *:data-[slot=bubble-content]:inset-ring-border [&>[data-slot=bubble-content]:is(button,a):hover]:bg-accent",
        ghost: "*:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:p-0 [&>[data-slot=bubble-content]:is(button,a)]:rounded-md [&>[data-slot=bubble-content]:is(button,a):hover]:bg-accent",
        destructive: "*:data-[slot=bubble-content]:bg-background-negative-light *:data-[slot=bubble-content]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Bubble({
  variant = "default",
  align = "start",
  className,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bubbleVariants> & {
    align?: "start" | "end"
  }) {
  return (
    <div
      data-slot="bubble"
      data-variant={variant}
      data-align={align}
      className={cn(bubbleVariants({ variant }), className)}
      {...props}
    />
  )
}

function BubbleContent({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "w-fit max-w-full min-w-0 overflow-hidden rounded-2xl px-3 py-2 text-paragraph-sm wrap-break-word text-foreground group-data-[align=end]/bubble:self-end [button]:cursor-pointer [button]:text-left [button,a]:transition-colors [button,a]:duration-fast [button,a]:outline-none [button,a]:focus-visible:ring-3 [button,a]:focus-visible:ring-border-focus-ring",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "bubble-content",
    },
  })
}

const bubbleReactionsVariants = cva(
  "absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full bg-muted px-1.5 py-0.5 text-paragraph-xs text-foreground ring-2 ring-background has-[button]:p-0",
  {
    variants: {
      side: {
        top: "top-0 -translate-y-3/4",
        bottom: "bottom-0 translate-y-3/4",
      },
      align: {
        start: "left-3",
        end: "right-3",
      },
    },
    defaultVariants: {
      side: "bottom",
      align: "end",
    },
  }
)

function BubbleReactions({
  side = "bottom",
  align = "end",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "end"
  side?: "top" | "bottom"
}) {
  return (
    <div
      data-slot="bubble-reactions"
      data-align={align}
      data-side={side}
      className={cn(bubbleReactionsVariants({ side, align }), className)}
      {...props}
    />
  )
}

export { BubbleGroup, Bubble, BubbleContent, BubbleReactions }
