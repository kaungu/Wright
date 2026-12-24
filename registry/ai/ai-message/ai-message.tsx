// AI Message from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, AI message page (AIMessage 2712:2334).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/message-pattern.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   from      agent is plain text across the column; person is a muted Bubble at the end, 320 at most
//   pending   agent shows Thinking, person shows Sending… under the bubble
//   actions   X Small ghost pills, 8 under the message
import * as React from "react"
import { cn } from "@/lib/utils"

import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { FancyButton } from "@/components/ui/fancy-button"
import { Message, MessageContent } from "@/components/ui/message"
import { TraceLine, TraceTitle } from "@/components/ui/trace"

function AIMessage({
  from = "agent",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Message>, "align"> & {
  from?: "agent" | "person"
}) {
  return (
    <Message
      data-from={from}
      align={from === "person" ? "end" : "start"}
      className={cn("group/ai-message", className)}
      {...props}
    >
      <MessageContent>{children}</MessageContent>
    </Message>
  )
}

/** The agent's reply: text, Trace, Code block and so on, 12 apart. Inline code gets the kit's look. */
function AIMessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="ai-message-content"
      className={cn(
        "flex w-full min-w-0 flex-col gap-3 wrap-break-word [&_:is(p,li)>code]:rounded-xs [&_:is(p,li)>code]:bg-muted [&_:is(p,li)>code]:px-1 [&_:is(p,li)>code]:py-0.5 [&_:is(p,li)>code]:font-mono [&_:is(p,li)>code]:text-label-xs",
        className
      )}
      {...props}
    />
  )
}

/** What the person wrote. */
function AIMessageBubble({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Bubble>, "align">) {
  return (
    <Bubble
      variant="muted"
      align="end"
      className={cn("max-w-80", className)}
      {...props}
    >
      <BubbleContent className="whitespace-pre-wrap">{children}</BubbleContent>
    </Bubble>
  )
}

/** Stands in for the agent's reply until its first part arrives. */
function AIMessagePending({
  children = "Thinking",
  ...props
}: Omit<React.ComponentProps<typeof TraceLine>, "status">) {
  return (
    <TraceLine role="status" status="running" {...props}>
      <TraceTitle>{children}</TraceTitle>
    </TraceLine>
  )
}

/** A short note under the bubble, such as Sending… */
function AIMessageStatus({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="ai-message-status"
      role="status"
      className={cn("text-paragraph-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function AIMessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="ai-message-actions"
      className={cn(
        "flex items-center group-data-[from=person]/ai-message:pr-3",
        className
      )}
      {...props}
    />
  )
}

/** Icon only, so give it an aria-label. */
function AIMessageAction({
  variant = "ghost",
  size = "icon-xs",
  shape = "pill",
  ...props
}: React.ComponentProps<typeof FancyButton>) {
  return <FancyButton variant={variant} size={size} shape={shape} {...props} />
}

export {
  AIMessage,
  AIMessageContent,
  AIMessageBubble,
  AIMessagePending,
  AIMessageStatus,
  AIMessageActions,
  AIMessageAction,
}
