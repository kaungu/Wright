# Message

One message in a chat between people, from the Figma kit (Messages page: Message [`2308:1716`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2308-1716), Message.Header [`2306:1707`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2306-1707)). For what an agent writes, use AI Message.

```bash
npx shadcn add kaungu/Wright/message
```

```tsx
<Message>
  <MessageAvatar>
    <Avatar size="xs"><AvatarFallback>OM</AvatarFallback></Avatar>
  </MessageAvatar>
  <MessageContent>
    <MessageHeader>Olivia</MessageHeader>
    <Bubble variant="muted"><BubbleContent>Did the export finish?</BubbleContent></Bubble>
    <MessageFooter><time className="font-mono">9:41 AM</time></MessageFooter>
  </MessageContent>
</Message>
```

| Figma | Code |
|---|---|
| Align start, end | `align`; pass the same to the `Bubble` |
| State pending | At the start, a `Marker` with "Olivia is typing…" in place of the bubble. At the end, a spinning `LoaderCircleIcon` and "Sending…" in the footer |
| Show avatar, Show header, Show footer | `MessageAvatar`, `MessageHeader`, `MessageFooter` |

`MessageGroup` stacks messages 8 apart. Install `bubble` and `avatar` with it; Message doesn't need them, so it doesn't install them.
