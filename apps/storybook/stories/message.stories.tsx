import type { Meta, StoryObj } from "@storybook/react-vite"
import { CheckCheckIcon, LoaderCircleIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/avatar/avatar"

import { Bubble, BubbleContent, BubbleGroup } from "../../../registry/base/bubble/bubble"
import { Marker, MarkerContent } from "../../../registry/base/marker/marker"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "../../../registry/base/message/message"
import { figmaUrl, Grid } from "./grid"

type Args = {
  align: "start" | "end"
  state: "default" | "pending"
  text: string
  showAvatar: boolean
  showHeader: boolean
  showFooter: boolean
}

function Example({ align, state, text, showAvatar, showHeader, showFooter }: Args) {
  const end = align === "end"
  const typing = state === "pending" && !end
  return (
    <Message align={align}>
      {showAvatar && !end && (
        <MessageAvatar>
          <Avatar size="xs">
            <AvatarFallback>OM</AvatarFallback>
          </Avatar>
        </MessageAvatar>
      )}
      <MessageContent className={typing ? "justify-center" : undefined}>
        {showHeader && !typing && <MessageHeader>{end ? "You" : "Olivia"}</MessageHeader>}
        {typing ? (
          <Marker role="status">
            <MarkerContent>Olivia is typing…</MarkerContent>
          </Marker>
        ) : (
          <Bubble align={align} variant={end ? "default" : "muted"}>
            <BubbleContent>{text}</BubbleContent>
          </Bubble>
        )}
        {showFooter && !typing && (
          <MessageFooter>
            {state === "pending" ? (
              <>
                <LoaderCircleIcon className="animate-spin" aria-hidden />
                Sending…
              </>
            ) : (
              <>
                <time className="font-mono">9:41 AM</time>
                {end && <CheckCheckIcon role="img" aria-label="Read" />}
              </>
            )}
          </MessageFooter>
        )}
      </MessageContent>
    </Message>
  )
}

const meta = {
  title: "Components/Message",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2308:1716") },
    docs: {
      description: {
        component: `The Message from the Figma kit (Messages page: Message 2308:1716, Message.Header 2306:1707): shadcn's Message in Wright's tokens, for people talking to people. It holds the avatar, the header, the bubble and the footer. Install with \`npx shadcn add kaungu/Wright/message\`. [Open in Figma](${figmaUrl("2308:1716")})`,
      },
    },
  },
  args: {
    align: "start",
    state: "default",
    text: "The retry finished and the invoices are in.",
    showAvatar: true,
    showHeader: false,
    showFooter: true,
  },
  argTypes: {
    align: { control: "inline-radio", options: ["start", "end"], description: "Figma Align" },
    state: { control: "inline-radio", options: ["default", "pending"], description: "Figma State" },
    showAvatar: { description: "Figma Show avatar" },
    showHeader: { description: "Figma Show header" },
    showFooter: { description: "Figma Show footer" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: (args) => (
    <div className="w-112">
      <Example {...args} />
    </div>
  ),
}

export const States: Story = {
  render: (args) => (
    <Grid
      rowLabel="Align"
      rows={["start", "end"] as const}
      columnLabel="State"
      columns={["default", "pending"] as const}
      cell={(align, state) => (
        <div className="w-112">
          <Example {...args} align={align} state={state} />
        </div>
      )}
    />
  ),
}

/** A short conversation, with the sender's name over the first message. */
export const Conversation: Story = {
  render: () => (
    <MessageGroup className="w-112 gap-6">
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <Message>
        <MessageAvatar>
          <Avatar size="xs">
            <AvatarFallback>OM</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Olivia</MessageHeader>
          <BubbleGroup>
            <Bubble variant="muted">
              <BubbleContent>Did the export finish?</BubbleContent>
            </Bubble>
            <Bubble variant="muted">
              <BubbleContent>Finance needs the invoices before noon.</BubbleContent>
            </Bubble>
          </BubbleGroup>
          <MessageFooter>
            <time className="font-mono">9:38 AM</time>
          </MessageFooter>
        </MessageContent>
      </Message>
      <Example
        align="end"
        state="default"
        text="The retry finished and the invoices are in."
        showAvatar={false}
        showHeader={false}
        showFooter
      />
    </MessageGroup>
  ),
}
