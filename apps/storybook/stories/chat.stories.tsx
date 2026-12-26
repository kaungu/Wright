import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { PlusIcon } from "lucide-react"

import {
  AIMessage,
  AIMessageBubble,
  AIMessageContent,
  AIMessagePending,
} from "../../../registry/ai/ai-message/ai-message"
import {
  Chat,
  ChatComposer,
  ChatDescription,
  ChatEmpty,
  ChatHeader,
  ChatReset,
  ChatThread,
  ChatThreadItem,
  ChatTitle,
} from "../../../registry/ai/chat/chat"
import {
  PromptInput,
  PromptInputActions,
  PromptInputButton,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
} from "../../../registry/ai/prompt-input/prompt-input"
import { Suggestion, SuggestionGroup } from "../../../registry/ai/suggestion/suggestion"
import { Tool, ToolOutput } from "../../../registry/ai/tool/tool"
import { Trace } from "../../../registry/base/trace/trace"
import { figmaUrl } from "./grid"

type Turn = { from: "agent" | "person"; text: string }

function Composer({ onSubmit, defaultValue }: { onSubmit?: (text: string) => void; defaultValue?: string }) {
  return (
    <PromptInput onSubmit={onSubmit} defaultValue={defaultValue}>
      <PromptInputTextarea placeholder="Ask the agent..." />
      <PromptInputToolbar>
        <PromptInputButton aria-label="Add files">
          <PlusIcon />
        </PromptInputButton>
        <PromptInputActions>
          <PromptInputSubmit />
        </PromptInputActions>
      </PromptInputToolbar>
    </PromptInput>
  )
}

function Header({ onReset }: { onReset?: () => void }) {
  return (
    <ChatHeader>
      <ChatTitle>New Thread</ChatTitle>
      <ChatDescription>Ask the agent to change your code.</ChatDescription>
      <ChatReset onClick={onReset} />
    </ChatHeader>
  )
}

function Example({ state }: { state: "conversation" | "responding" | "empty" }) {
  return (
    <div className="h-216 w-md max-w-full">
      <Chat aria-label="New Thread">
        <Header />
        {state === "empty" ? (
          <ChatEmpty
            title="What should we build?"
            description="The agent can read your code, run commands and make changes."
          />
        ) : (
          <ChatThread>
            <ChatThreadItem scrollAnchor>
              <AIMessage from="person">
                <AIMessageBubble>Add a dark mode toggle to the header</AIMessageBubble>
              </AIMessage>
            </ChatThreadItem>
            <ChatThreadItem>
              <AIMessage>
                <AIMessageContent>
                  <Trace>
                    <Tool title="Read site-header.tsx">
                      <ToolOutput>{"export function SiteHeader() {"}</ToolOutput>
                    </Tool>
                    <Tool title="Ran npx shadcn add button">
                      <ToolOutput>Created components/ui/button.tsx</ToolOutput>
                    </Tool>
                  </Trace>
                  <p>
                    I added a <code>ModeToggle</code> to the site header. It switches the theme with{" "}
                    <code>next-themes</code>.
                  </p>
                  <h3 className="text-label-sm">Changes</h3>
                  <ul className="flex list-disc flex-col gap-1 pl-5">
                    <li>
                      New file <code>mode-toggle.tsx</code>
                    </li>
                    <li>
                      The header shows the toggle next to the search
                    </li>
                  </ul>
                </AIMessageContent>
              </AIMessage>
            </ChatThreadItem>
            <ChatThreadItem scrollAnchor>
              <AIMessage from="person">
                <AIMessageBubble>Does the build still pass?</AIMessageBubble>
              </AIMessage>
            </ChatThreadItem>
            <ChatThreadItem>
              <AIMessage>
                {state === "responding" ? (
                  <AIMessagePending />
                ) : (
                  <AIMessageContent>
                    <Tool title="Ran pnpm build">
                      <ToolOutput>✓ Compiled successfully in 4.2s</ToolOutput>
                    </Tool>
                    <p>The build passes, so it is ready to ship.</p>
                  </AIMessageContent>
                )}
              </AIMessage>
            </ChatThreadItem>
          </ChatThread>
        )}
        <ChatComposer>
          <Composer defaultValue={state === "empty" ? "Add a dark mode toggle to the settings page." : ""} />
        </ChatComposer>
      </Chat>
    </div>
  )
}

const meta = {
  title: "AI elements/Chat",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2712:5112") },
    docs: {
      description: {
        component: `The Chat from the Figma kit (Chat page, 2712:5112): a whole chat with an agent, made of AI message, Trace, Suggestion and Prompt input. It has no AI SDK in it, so it works with any backend. Install with \`npx shadcn add kaungu/Wright/chat\`. [Open in Figma](${figmaUrl("2712:5112")})`,
      },
    },
  },
  args: { state: "conversation" },
  argTypes: {
    state: { control: "inline-radio", options: ["conversation", "responding", "empty"], description: "Figma State" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Responding: Story = { args: { state: "responding" } }

export const Empty: Story = { args: { state: "empty" } }

const replies: Record<string, string> = {
  "Add a dark mode toggle": "Added a ModeToggle to the site header. It calls setTheme from next-themes.",
  "Fix the failing build": "The build failed on a missing import in app/page.tsx. I added it and the build passes.",
  "Write tests for the form": "Added four tests in signup-form.test.tsx. They cover the empty, invalid and valid states.",
}

/** Send a message or press a suggestion. The replies are made up. */
export const Interactive: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: function Render() {
    const [turns, setTurns] = useState<Turn[]>([])
    const pending = turns.at(-1)?.from === "person"

    function send(text: string) {
      setTurns((current) => [...current, { from: "person", text }])
      setTimeout(() => {
        const reply = replies[text] ?? "This demo only knows the suggestions. Pick one."
        setTurns((current) => (current.length > 0 ? [...current, { from: "agent", text: reply }] : current))
      }, 1200)
    }

    return (
      <div className="h-144 w-md max-w-full">
        <Chat aria-label="New Thread">
          <Header onReset={() => setTurns([])} />
          {turns.length === 0 ? (
            <ChatEmpty
              title="What should we build?"
              description="The agent can read your code, run commands and make changes."
            />
          ) : (
            <ChatThread>
              {turns.map((turn, index) => (
                <ChatThreadItem key={index} scrollAnchor={turn.from === "person"}>
                  <AIMessage from={turn.from}>
                    {turn.from === "person" ? (
                      <AIMessageBubble>{turn.text}</AIMessageBubble>
                    ) : (
                      <AIMessageContent>
                        <p>{turn.text}</p>
                      </AIMessageContent>
                    )}
                  </AIMessage>
                </ChatThreadItem>
              ))}
              {pending && (
                <ChatThreadItem>
                  <AIMessage>
                    <AIMessagePending />
                  </AIMessage>
                </ChatThreadItem>
              )}
            </ChatThread>
          )}
          <ChatComposer>
            <SuggestionGroup>
              {Object.keys(replies).map((suggestion) => (
                <Suggestion key={suggestion} disabled={pending} onClick={() => send(suggestion)}>
                  {suggestion}
                </Suggestion>
              ))}
            </SuggestionGroup>
            <Composer onSubmit={send} />
          </ChatComposer>
        </Chat>
      </div>
    )
  },
}
