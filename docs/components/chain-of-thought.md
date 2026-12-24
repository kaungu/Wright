# Chain of thought

The steps an agent took to reach an answer, from the Figma kit (Chain of thought page, [`2711:3335`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2711-3335)). Built from [Trace](trace.md).

```bash
npx shadcn add kaungu/Wright/chain-of-thought
```

```tsx
<ChainOfThought status="done" title="Researched in 2 steps">
  <ChainOfThoughtStep title="Read the build log">
    <CodeBlock size="sm"><CodeBlockContent wrap>{log}</CodeBlockContent></CodeBlock>
  </ChainOfThoughtStep>
  <ChainOfThoughtStep title="Searched the code for cacheKey" />
</ChainOfThought>
```

| Figma | Code |
|---|---|
| Status done, running, error | `status`, which also picks the icon |
| Title | `title` |
| Steps | `ChainOfThoughtStep`, with its own `status` and `title`. A step with children opens; one without is a plain line |
| Open | `open`, `defaultOpen`, `onOpenChange` |

It opens by itself while the status is running and closes when it's done. Once a person opens or closes it, it stays the way they left it. Set `open` and `onOpenChange` to control it yourself, or `defaultOpen` to choose how it starts.

Say what happened in the title ("Failed to search the web"), so the state doesn't depend on colour.
