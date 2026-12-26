# Tool

One tool call, from the Figma kit (Tool page, [`2711:5425`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2711-5425)). Built from [Trace](trace.md) and [Code block](code-block.md).

```bash
npx shadcn add kaungu/Wright/tool
```

```tsx
<Trace>
  <Tool title="Ran node --version">
    <ToolOutput>v24.18.0</ToolOutput>
  </Tool>
  <Tool status="error" title="Failed to run pnpm --version">
    <ToolOutput>command not found: pnpm</ToolOutput>
  </Tool>
  <Tool status="running" title="Running npm --version" />
</Trace>
```

| Figma | Code |
|---|---|
| Status done, running, error | `status` |
| Title, icon | `title`, `icon` (a terminal by default) |
| Output | `ToolOutput`, or anything else as children |
| Open | `open`, `defaultOpen`, `onOpenChange` |

Without children it is a plain line, which suits a call that is still running.

Say what happened in the title ("Failed to search the web"), so the state doesn't depend on colour.

To ask before a tool runs, use [Confirmation](confirmation.md).
