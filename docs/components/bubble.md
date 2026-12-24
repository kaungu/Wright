# Bubble

A chat bubble, from the Figma kit (Bubbles page: Bubble [`2305:1724`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2305-1724), Bubble.Reactions [`2708:2272`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2708-2272), Bubble.Group [`2708:2367`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2708-2367)).

```bash
npx shadcn add kaungu/Wright/bubble
```

```tsx
<Bubble align="end">
  <BubbleContent>The retry finished and the invoices are in.</BubbleContent>
  <BubbleReactions role="img" aria-label="Reactions: thumbs up, 2">👍 2</BubbleReactions>
</Bubble>
```

| Figma | Code |
|---|---|
| Variant default, secondary, muted, tinted, outline, ghost, destructive | `variant` |
| Show reactions | `BubbleReactions`, with `side` and `align` |
| Bubble.Group | `BubbleGroup`: 8 apart |

A bubble is at most 80% of its row; ghost fills it. `<BubbleContent render={<button />}>` makes it a button. The default, secondary, outline and ghost bubbles change colour on hover then; muted, tinted and destructive have no hover token, so they rely on the cursor and the focus ring (a Wright gap).
