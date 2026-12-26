import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/button/button"

import { Bubble, BubbleContent } from "../../../registry/base/bubble/bubble"
import { Message, MessageContent } from "../../../registry/base/message/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "../../../registry/base/message-scroller/message-scroller"
import { figmaUrl } from "./grid"

type Turn = { from: "person" | "agent"; text: string }

const turns: Turn[] = [
  {
    from: "person",
    text: "I'm building a chat for our app. Every time the AI streams a reply, the whole thread jumps around.",
  },
  {
    from: "agent",
    text: "Wrap your message list in MessageScroller and turn on autoScroll. The view stays at the bottom as the text arrives, but only while the reader is already there. If they scroll up to read something earlier, their place is kept.",
  },
  { from: "person", text: "And when someone sends a new message?" },
  {
    from: "agent",
    text: "Set scrollAnchor on the person's turn. The new question settles near the top and the reply starts in view, with a little of the previous exchange still showing above it.",
  },
  { from: "person", text: "Does this work with a screen reader?" },
  {
    from: "agent",
    text: 'The content has role="log", so new messages are announced as they arrive. The scroll button is a real button with a label, and it leaves the tab order when you are already at the bottom.',
  },
]

type Args = { autoScroll: boolean; defaultScrollPosition: "start" | "end" | "last-anchor" }

function Example({ autoScroll, defaultScrollPosition }: Args) {
  const [messages, setMessages] = React.useState(turns)
  return (
    <div className="flex w-112 flex-col gap-4">
      <div className="h-96 overflow-hidden rounded-xl border border-border">
        <MessageScrollerProvider autoScroll={autoScroll} defaultScrollPosition={defaultScrollPosition}>
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent className="p-6">
                {messages.map((turn, index) => (
                  <MessageScrollerItem key={index} messageId={String(index)} scrollAnchor={turn.from === "person"}>
                    <Message align={turn.from === "person" ? "end" : "start"}>
                      <MessageContent>
                        <Bubble
                          align={turn.from === "person" ? "end" : "start"}
                          variant={turn.from === "person" ? "muted" : "ghost"}
                        >
                          <BubbleContent>{turn.text}</BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </div>
      <Button
        variant="outline"
        className="self-start"
        onClick={() => setMessages([...messages, turns[messages.length % turns.length]])}
      >
        Add the next message
      </Button>
    </div>
  )
}

const meta = {
  title: "Components/Message Scroller",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2708:2614") },
    docs: {
      description: {
        component: `The Message scroller from the Figma kit (Message scrollers page, MessageScroller 2708:2614): shadcn's Message Scroller in Wright's tokens. It keeps the reader's place while a reply streams in, and a round button jumps to the latest message. Install with \`npx shadcn add kaungu/Wright/message-scroller\`. [Open in Figma](${figmaUrl("2708:2614")})`,
      },
    },
  },
  args: { autoScroll: true, defaultScrollPosition: "end" },
  argTypes: {
    defaultScrollPosition: { control: "inline-radio", options: ["start", "end", "last-anchor"] },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Scroll up and the button appears. */
export const Playground: Story = {}

/** Opened at the start of the thread, so the scroll button shows. */
export const WithScrollButton: Story = { args: { defaultScrollPosition: "start" } }
