# Task

One piece of an agent's work, from the Figma kit (Task page, [`2711:4710`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2711-4710)). Built from [Trace](trace.md).

```bash
npx shadcn add kaungu/Wright/task
```

```tsx
<Task status="running" title="Updating the page metadata">
  <TaskStep>Edited app/layout.tsx</TaskStep>
  <TaskStep status="running">Editing app/page.tsx</TaskStep>
</Task>
```

| Figma | Code |
|---|---|
| Status done, running, error | `status`, which also picks the icon |
| Title | `title` |
| Steps | `TaskStep`, a line without an icon, with its own `status` |
| Open | `open`, `defaultOpen`, `onOpenChange` |

It opens by itself while the status is running and closes when it's done. Once a person opens or closes it, it stays the way they left it. Set `open` and `onOpenChange` to control it yourself, or `defaultOpen` to choose how it starts.

Say what happened in the title ("Failed to search the web"), so the state doesn't depend on colour.
