# AI message

One message in a chat with an agent, from the Figma kit (AI message page, [`2712:2334`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-2334)). For people talking to people, use [Message](message.md).

```bash
npx shadcn add kaungu/Wright/ai-message
```

```tsx
<AIMessage from="person">
  <AIMessageBubble>Which component should I use?</AIMessageBubble>
</AIMessage>
<AIMessage>
  <AIMessageContent>
    <p>Install Dialog, then open it from <code>site-header.tsx</code>.</p>
  </AIMessageContent>
  <AIMessageActions>
    <AIMessageAction aria-label="Copy"><CopyIcon /></AIMessageAction>
  </AIMessageActions>
</AIMessage>
```

| Figma | Code |
|---|---|
| From agent, person | `from` (agent is the default) |
| Content | `AIMessageContent` for the agent, `AIMessageBubble` for the person |
| State pending | `AIMessagePending` (Thinking) for the agent, `AIMessageStatus` (Sending…) for the person |
| Show actions | `AIMessageActions` with `AIMessageAction` |

`AIMessageContent` spaces its parts 12 apart and styles inline code. It doesn't read Markdown: use a Markdown renderer inside it.

The actions are icons only, so each one needs an `aria-label`.
