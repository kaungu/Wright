# Subagent

Another agent's work inside a reply, from the Figma kit (Subagent page, [`2711:4467`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2711-4467)). Built from [Trace](trace.md).

```bash
npx shadcn add kaungu/Wright/subagent
```

```tsx
<Subagent name="research" status="done">
  <SubagentSteps>
    <SubagentStep title="Ran grep -rn cacheKey scripts">…</SubagentStep>
    <SubagentStep title="Ran ls public/images | wc -l">…</SubagentStep>
  </SubagentSteps>
  <SubagentReport>The cache is keyed on the commit SHA.</SubagentReport>
</Subagent>
```

| Figma | Code |
|---|---|
| Status done, running, error | `status`, which also picks the icon |
| Ran the research subagent | Written for you from `status` and `name`; `title` replaces it |
| Steps | `SubagentSteps` with `SubagentStep` |
| Report, Show report | `SubagentReport`; leave it out to hide it |
| Open | `open`, `defaultOpen`, `onOpenChange` |

It opens by itself while the status is running and closes when it's done. Once a person opens or closes it, it stays the way they left it. Set `open` and `onOpenChange` to control it yourself, or `defaultOpen` to choose how it starts.
