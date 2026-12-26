# Reasoning

What a model thought before it answered, from the Figma kit (Reasoning page, [`2711:3976`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2711-3976)). shadcn ships it as an example built from [Trace](trace.md); Wright packs it as a component.

```bash
npx shadcn add kaungu/Wright/reasoning
```

```tsx
<Reasoning status={streaming ? "running" : "done"} duration={5}>
  {text}
</Reasoning>
```

| Figma | Code |
|---|---|
| Status done, running | `status` |
| Thought for 5s, Thinking | Written for you from `status` and `duration` (seconds); `title` replaces it |
| Text | `children`; line breaks are kept |
| Open | `open`, `defaultOpen`, `onOpenChange` |

It opens by itself while the status is running and closes when it's done. Once a person opens or closes it, it stays the way they left it. Set `open` and `onOpenChange` to control it yourself, or `defaultOpen` to choose how it starts.

With no text yet, it is a plain Thinking line.
