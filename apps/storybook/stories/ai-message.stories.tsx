import type { Meta, StoryObj } from "@storybook/react-vite"
import { CopyIcon, PencilIcon, RefreshCwIcon, ThumbsDownIcon, ThumbsUpIcon } from "lucide-react"

import {
  AIMessage,
  AIMessageAction,
  AIMessageActions,
  AIMessageBubble,
  AIMessageContent,
  AIMessagePending,
  AIMessageStatus,
} from "../../../registry/ai/ai-message/ai-message"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "../../../registry/base/code-block/code-block"
import { figmaUrl, Grid } from "./grid"

const command = "npx shadcn@latest add dialog"

function Example({ from, state, showActions }: { from: "agent" | "person"; state: "default" | "pending"; showActions: boolean }) {
  if (from === "person") {
    return (
      <AIMessage from="person">
        <AIMessageBubble>Which component should I use for the settings page?</AIMessageBubble>
        {state === "pending" ? (
          <AIMessageStatus>Sending…</AIMessageStatus>
        ) : (
          showActions && (
            <AIMessageActions>
              <AIMessageAction aria-label="Copy">
                <CopyIcon />
              </AIMessageAction>
              <AIMessageAction aria-label="Edit">
                <PencilIcon />
              </AIMessageAction>
            </AIMessageActions>
          )
        )}
      </AIMessage>
    )
  }
  if (state === "pending") {
    return (
      <AIMessage>
        <AIMessagePending />
      </AIMessage>
    )
  }
  return (
    <AIMessage>
      <AIMessageContent>
        <p>
          Install Dialog, then open it from the gear button in <code>site-header.tsx</code>.
        </p>
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>bash</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={command} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent lineNumbers>{command}</CodeBlockContent>
        </CodeBlock>
        <p>
          Wrap the button in a <code>DialogTrigger</code> and put the settings form in <code>DialogContent</code>. Focus
          moves into the dialog when it opens, and <span className="text-label-sm">Esc</span> closes it.
        </p>
      </AIMessageContent>
      {showActions && (
        <AIMessageActions>
          <AIMessageAction aria-label="Copy">
            <CopyIcon />
          </AIMessageAction>
          <AIMessageAction aria-label="Good response">
            <ThumbsUpIcon />
          </AIMessageAction>
          <AIMessageAction aria-label="Bad response">
            <ThumbsDownIcon />
          </AIMessageAction>
          <AIMessageAction aria-label="Retry">
            <RefreshCwIcon />
          </AIMessageAction>
        </AIMessageActions>
      )}
    </AIMessage>
  )
}

const meta = {
  title: "AI elements/AI message",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2712:2334") },
    docs: {
      description: {
        component: `The AIMessage from the Figma kit (AI message page, 2712:2334): one message in a chat with an agent. The agent's reply is plain content across the column, the person's is a muted bubble. For people talking to people, use Message. Install with \`npx shadcn add kaungu/Wright/ai-message\`. [Open in Figma](${figmaUrl("2712:2334")})`,
      },
    },
  },
  decorators: [
    (Story, { name }) =>
      name === "States" ? (
        <Story />
      ) : (
        <div className="w-md max-w-full">
          <Story />
        </div>
      ),
  ],
  args: { from: "agent", state: "default", showActions: true },
  argTypes: {
    from: { control: "inline-radio", options: ["agent", "person"], description: "Figma From" },
    state: { control: "inline-radio", options: ["default", "pending"], description: "Figma State" },
    showActions: { description: "Figma Show actions" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const States: Story = {
  render: () => (
    <Grid
      rowLabel="From"
      rows={["agent", "person"] as const}
      columnLabel="State"
      columns={["default", "pending"] as const}
      cell={(from, state) => (
        <div className="w-md">
          <Example from={from} state={state} showActions />
        </div>
      )}
    />
  ),
}
