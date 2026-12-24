# Chat

A whole chat with an agent, from the Figma kit (Chat page, [`2712:5112`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-5112)). It has no AI SDK in it, so it works with any backend.

```bash
npx shadcn add kaungu/Wright/chat
```

```tsx
<Chat aria-label="New Thread">
  <ChatHeader>
    <ChatTitle>New Thread</ChatTitle>
    <ChatDescription>Ask the agent to change your code.</ChatDescription>
    <ChatReset onClick={reset} />
  </ChatHeader>
  {messages.length === 0 ? (
    <ChatEmpty title="What should we build?" description="The agent can read your code." />
  ) : (
    <ChatThread>
      {messages.map((message) => (
        <ChatThreadItem key={message.id} scrollAnchor={message.from === "person"}>
          <AIMessage from={message.from}>…</AIMessage>
        </ChatThreadItem>
      ))}
    </ChatThread>
  )}
  <ChatComposer>
    <PromptInput onSubmit={send}>…</PromptInput>
  </ChatComposer>
</Chat>
```

| Figma | Code |
|---|---|
| Show header, title, description | `ChatHeader`, `ChatTitle`, `ChatDescription`, `ChatReset` |
| Thread | `ChatThread`, a [Message scroller](message-scroller.md), with a `ChatThreadItem` per message |
| State responding | An `AIMessagePending` as the last message |
| State empty | `ChatEmpty` in place of the thread |
| Composer | `ChatComposer`; Suggestions go above the [Prompt input](prompt-input.md) |

Chat fills its container, so give the container a height.

The thread follows the reply while it streams and stops when the person scrolls up.
