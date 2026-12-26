# Plan

What an agent is going to do and how far it is, from the Figma kit (Plan page, [`2711:3581`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2711-3581)). Built from [Trace](trace.md).

```bash
npx shadcn add kaungu/Wright/plan
```

```tsx
<Plan status="running" title="Plan: migrate to Base UI" description="1 of 3 done">
  <PlanStep status="done">Install @base-ui/react</PlanStep>
  <PlanStep status="running">Replace the Radix imports</PlanStep>
  <PlanStep>Run the type checker</PlanStep>
</Plan>
```

| Figma | Code |
|---|---|
| Status running, done | `status` |
| Title, description | `title`, `description` |
| Steps | `PlanStep` with `status` done, running or pending (the default) |
| Open | `defaultOpen` (true), `open`, `onOpenChange` |

A plan starts open, because people want to read it before the agent goes on.
