// shadcn/ui Message, Base UI build, vega style, with Wright's tokens and text styles.
// Figma: Wright UI Kit — Alpha, Messages page (Message 2308:1716, Message.Header 2306:1707).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/registry/bases/base/ui/message.tsx, with the
//   cn-message-* classes from apps/v4/registry/styles/style-vega.css written in.
// Structure, props and data-slot names are upstream's. Wright changes classes only:
//   avatar     28 (Avatar size xs), level with the first line (upstream: with the last)
//   content    bubble, header and footer 8 apart (upstream 10)
//   header, footer  3. Label/X Small in content-secondary, in line with the bubble's text, 8 between parts
import * as React from "react"
import { cn } from "@/lib/utils"

function MessageGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  )
}

function Message({
  className,
  align = "start",
  ...props
}: React.ComponentProps<"div"> & { align?: "start" | "end" }) {
  return (
    <div
      data-slot="message"
      data-align={align}
      className={cn(
        "group/message relative flex w-full min-w-0 gap-2 text-paragraph-sm text-foreground data-[align=end]:flex-row-reverse",
        className
      )}
      {...props}
    />
  )
}

function MessageAvatar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-avatar"
      className={cn(
        "flex w-fit min-w-7 shrink-0 items-center justify-center self-start overflow-hidden rounded-full bg-muted",
        className
      )}
      {...props}
    />
  )
}

function MessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-content"
      className={cn(
        "flex w-full min-w-0 flex-col gap-2 wrap-break-word group-data-[align=end]/message:*:data-slot:self-end",
        className
      )}
      {...props}
    />
  )
}

function MessageHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-header"
      className={cn(
        "flex max-w-full min-w-0 items-center gap-2 px-3 text-label-xs text-muted-foreground group-has-[[data-slot=bubble][data-variant=ghost]]/message:px-0",
        className
      )}
      {...props}
    />
  )
}

function MessageFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-footer"
      className={cn(
        "flex max-w-full min-w-0 items-center gap-2 px-3 text-label-xs text-muted-foreground group-has-[[data-slot=bubble][data-variant=ghost]]/message:px-0 [&>svg:not([class*='size-'])]:size-4 group-data-[align=end]/message:justify-end",
        className
      )}
      {...props}
    />
  )
}

export {
  MessageGroup,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
}
