// shadcn/ui Attachment, Base UI build, vega style, with Wright's tokens and text styles.
// Figma: Wright UI Kit — Alpha, Attachments page (Attachment 2707:3238, Attachment.Media 2707:2706,
//   Attachment.Group 2707:3336).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/registry/bases/base/ui/attachment.tsx, with the
//   cn-attachment-* classes from apps/v4/registry/styles/style-vega.css written in.
// Structure, props and data-slot names are upstream's. Wright changes classes only:
//   card       background-elevated, radius-xl (radius-lg at xs), padding 8, 6 or 4 all round. The 1px border
//              is drawn inside the edge, so it takes no space: border-opaque, dashed when idle,
//              border-negative on an error
//   vertical   120, 116 or 112 wide, so the picture is always 104 (upstream w-24, or w-30 with text)
//              It doesn't wrap (upstream flex-wrap), which cut the text short at its natural width
//   text       3. Label/Small (X Small at sm and xs) over 4. Paragraph/X Small in content-secondary
//   focus      AttachmentTrigger rings the whole card with the 3px border-focus-ring
// The title shimmers while uploading or processing: the `shimmer` utility from shadcn/tailwind.css, which
// `shadcn init` adds. The same file has the fade on the group's edges.
import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

import { FancyButton } from "@/components/ui/fancy-button"

const attachmentVariants = cva(
  "group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 rounded-xl bg-card text-foreground transition-colors duration-fast after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-border has-[>a,>button]:hover:bg-background-secondary has-[>a:focus-visible,>button:focus-visible]:ring-3 has-[>a:focus-visible,>button:focus-visible]:ring-border-focus-ring has-[>a:focus-visible,>button:focus-visible]:after:border-ring data-[state=error]:after:border-destructive data-[state=idle]:after:border-dashed",
  {
    variants: {
      size: {
        default: "gap-2 p-2",
        sm: "gap-2 p-1.5",
        xs: "gap-1.5 rounded-lg p-1",
      },
      orientation: {
        horizontal: "items-center",
        vertical: "w-30 flex-col data-[size=sm]:w-29 data-[size=xs]:w-28",
      },
    },
  }
)

function Attachment({
  className,
  state = "done",
  size = "default",
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof attachmentVariants> & {
    state?: "idle" | "uploading" | "processing" | "error" | "done"
  }) {
  return (
    <div
      data-slot="attachment"
      data-state={state}
      data-size={size}
      data-orientation={orientation}
      className={cn(attachmentVariants({ size, orientation }), className)}
      {...props}
    />
  )
}

const attachmentMediaVariants = cva(
  "relative flex aspect-square w-full shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-foreground group-data-[orientation=horizontal]/attachment:w-10 group-data-[orientation=horizontal]/attachment:group-data-[size=sm]/attachment:w-8 group-data-[orientation=horizontal]/attachment:group-data-[size=xs]/attachment:w-7 group-data-[size=xs]/attachment:rounded-md group-data-[state=error]/attachment:bg-background-negative-light group-data-[state=error]/attachment:text-destructive [&_svg]:pointer-events-none [&_svg]:text-current [&_svg:not([class*='size-'])]:size-4 group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-6 group-data-[orientation=vertical]/attachment:*:data-[slot=spinner]:size-6",
  {
    variants: {
      variant: {
        icon: "",
        image:
          "opacity-60 group-data-[state=done]/attachment:opacity-100 group-data-[state=idle]/attachment:opacity-100 *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "icon",
    },
  }
)

function AttachmentMedia({
  className,
  variant = "icon",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof attachmentMediaVariants>) {
  return (
    <div
      data-slot="attachment-media"
      data-variant={variant}
      className={cn(attachmentMediaVariants({ variant }), className)}
      {...props}
    />
  )
}

function AttachmentContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-content"
      className={cn(
        "flex max-w-full min-w-0 flex-1 flex-col gap-0.5 group-data-[orientation=vertical]/attachment:w-full group-data-[orientation=vertical]/attachment:px-1 group-data-[orientation=vertical]/attachment:pb-1",
        className
      )}
      {...props}
    />
  )
}

function AttachmentTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-title"
      className={cn(
        "block max-w-full min-w-0 text-label-xs group-data-[size=default]/attachment:text-label-sm truncate group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer",
        className
      )}
      {...props}
    />
  )
}

function AttachmentDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-description"
      className={cn(
        "block min-w-0 truncate text-paragraph-xs text-muted-foreground group-data-[state=error]/attachment:text-destructive",
        "max-w-full",
        className
      )}
      {...props}
    />
  )
}

function AttachmentActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-actions"
      className={cn(
        "relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:right-3 group-data-[orientation=vertical]/attachment:gap-1",
        className
      )}
      {...props}
    />
  )
}

function AttachmentAction({
  className,
  variant,
  size = "icon-xs",
  ...props
}: React.ComponentProps<typeof FancyButton>) {
  return (
    <FancyButton
      data-slot="attachment-action"
      variant={variant ?? "ghost"}
      size={size}
      className={className}
      {...props}
    />
  )
}

function AttachmentTrigger({
  className,
  render,
  type,
  ...props
}: useRender.ComponentProps<"button">) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        type: render ? type : (type ?? "button"),
        className: cn(
          "absolute inset-0 z-10 outline-none",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "attachment-trigger",
    },
  })
}

function AttachmentGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-group"
      className={cn(
        "flex min-w-0 scroll-px-1 gap-3 py-1 scroll-fade-x snap-x snap-mandatory scrollbar-none overflow-x-auto overscroll-x-contain *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start",
        className
      )}
      {...props}
    />
  )
}

export {
  Attachment,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
  AttachmentTrigger,
}
