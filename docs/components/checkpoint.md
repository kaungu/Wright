# Checkpoint

A point in a chat to go back to, from the Figma kit (Checkpoint page, [`2712:2411`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-2411)). Built from [Marker](marker.md).

```bash
npx shadcn add kaungu/Wright/checkpoint
```

```tsx
<Checkpoint label="Button renamed" onRestore={() => restore(message.id)} />
```

| Figma | Code |
|---|---|
| Label | `label` |
| State past | With `onRestore` |
| State current | Without `onRestore`, because there is nothing to go back to |

Restoring drops the messages after it. If that loses work, ask first with an [Alert dialog](alert-dialog.md).
