# Terminal

A command and its output, from the Figma kit (Terminal page, [`2711:4945`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2711-4945)). Built from [Trace](trace.md) and [Code block](code-block.md).

```bash
npx shadcn add kaungu/Wright/terminal
```

```tsx
<Terminal command="pnpm test" status="error" exitCode={1}>
  {output}
</Terminal>
```

| Figma | Code |
|---|---|
| Status done, running, error | `status` |
| Ran pnpm test, pnpm test exited with code 1 | Written for you from `command`, `status` and `exitCode`; `title` replaces it |
| Output | `children`, in a small Code block that scrolls after 256 |
| Open | `open`, `defaultOpen`, `onOpenChange` |

It opens by itself while the status is running and closes when it's done. Once a person opens or closes it, it stays the way they left it. Set `open` and `onOpenChange` to control it yourself, or `defaultOpen` to choose how it starts.

Use it for a command whose output matters, such as tests or a build. For a quick call, use [Tool](tool.md).
