"use client"

// Chat from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Chat page (Chat 2712:5112).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/chat-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   Chat           the frame: background-primary, a border-opaque line drawn inside the edge, radius-xl
//   ChatHeader     title, description and Reset
//   ChatThread     a Message scroller; wrap every message in ChatThreadItem. ChatEmpty takes its place
//   ChatComposer   holds the Prompt input
import * as React from "react"
import { MessageCircleDashedIcon, RotateCwIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { FancyButton } from "@/components/ui/fancy-button"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

function Chat({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="chat"
      className={cn(
        "relative flex size-full min-h-0 min-w-0 flex-col overflow-hidden rounded-xl bg-background text-foreground after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-border",
        className
      )}
      {...props}
    />
  )
}

function ChatHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="chat-header"
      className={cn(
        "grid shrink-0 grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-6 pt-6 pb-4 *:[button]:col-start-2 *:[button]:row-span-2 *:[button]:row-start-1",
        className
      )}
      {...props}
    />
  )
}

function ChatTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-title"
      className={cn("min-w-0 truncate text-label-md", className)}
      {...props}
    />
  )
}

function ChatDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="chat-description"
      className={cn(
        "col-start-1 min-w-0 text-paragraph-sm text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function ChatReset({
  variant = "outline",
  size = "icon-sm",
  shape = "pill",
  "aria-label": ariaLabel = "Start a new thread",
  children,
  ...props
}: React.ComponentProps<typeof FancyButton>) {
  return (
    <FancyButton
      variant={variant}
      size={size}
      shape={shape}
      aria-label={ariaLabel}
      {...props}
    >
      {children ?? <RotateCwIcon />}
    </FancyButton>
  )
}

/**
 * Follows the reply while it streams, and stops when the person scrolls up. The content is as wide as the
 * scroller, not the space beside the scrollbar, so both sides keep their 24.
 */
function ChatThread({
  className,
  children,
  ...props
}: React.ComponentProps<typeof MessageScrollerContent>) {
  return (
    <MessageScrollerProvider>
      <MessageScroller className="@container h-auto flex-1">
        <MessageScrollerViewport className="overflow-x-hidden">
          <MessageScrollerContent
            className={cn("w-[100cqw] gap-6 px-6 py-2", className)}
            {...props}
          >
            {children}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  )
}

/** One message in the thread. Set scrollAnchor on the messages a person sent. */
function ChatThreadItem(
  props: React.ComponentProps<typeof MessageScrollerItem>
) {
  return <MessageScrollerItem {...props} />
}

function ChatEmpty({
  icon = <MessageCircleDashedIcon />,
  title,
  description,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Empty>, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <Empty className={cn("px-6 py-0", className)} {...props}>
      <EmptyHeader>
        <EmptyMedia variant="icon">{icon}</EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        {description && <EmptyDescription>{description}</EmptyDescription>}
      </EmptyHeader>
    </Empty>
  )
}

function ChatComposer({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-composer"
      className={cn("flex shrink-0 flex-col gap-3 px-6 pt-4 pb-6", className)}
      {...props}
    />
  )
}

export {
  Chat,
  ChatHeader,
  ChatTitle,
  ChatDescription,
  ChatReset,
  ChatThread,
  ChatThreadItem,
  ChatEmpty,
  ChatComposer,
}
