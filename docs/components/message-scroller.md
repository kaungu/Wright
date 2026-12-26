# Message Scroller

The scrolling part of a chat, from the Figma kit (Message scrollers page, MessageScroller [`2708:2614`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2708-2614)). It keeps the reader's place while a reply streams in.

```bash
npx shadcn add kaungu/Wright/message-scroller
```

```tsx
<MessageScrollerProvider autoScroll>
  <MessageScroller>
    <MessageScrollerViewport>
      <MessageScrollerContent>
        <MessageScrollerItem messageId={id} scrollAnchor>…</MessageScrollerItem>
      </MessageScrollerContent>
    </MessageScrollerViewport>
    <MessageScrollerButton />
  </MessageScroller>
</MessageScrollerProvider>
```

| Figma | Code |
|---|---|
| Messages, 32 apart | `MessageScrollerItem` in `MessageScrollerContent` |
| Scroll button | `MessageScrollerButton`: shows only when there is something below |

Give the scroller a parent with a height. Put `scrollAnchor` on the person's message, so a new question settles near the top. The behaviour comes from `@shadcn/react`; the hooks `useMessageScroller`, `useMessageScrollerScrollable` and `useMessageScrollerVisibility` are exported too. `shadcn init` adds `shadcn/tailwind.css` to a project; this component needs it for the fade above the bottom edge.
