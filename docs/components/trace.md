# Trace

The steps an agent took, one line each, from the Figma kit (Trace page: Trace.Line [`2704:2365`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2704-2365), Trace.Trigger [`2704:2489`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2704-2489), Trace.Content [`2706:2251`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2706-2251)). A line is plain, a link, or opens to show its detail. The AI elements (Reasoning, Tool, Plan and so on) are built from it.

```bash
npx shadcn add kaungu/Wright/trace
```

```tsx
<Trace>
  <TraceCollapsible>
    <TraceCollapsibleTrigger>
      <TraceLine>
        <TraceIcon><TerminalIcon /></TraceIcon>
        <TraceTitle>Ran git status --short</TraceTitle>
      </TraceLine>
    </TraceCollapsibleTrigger>
    <TraceCollapsibleContent>…</TraceCollapsibleContent>
  </TraceCollapsible>
  <TraceLine status="running">
    <TraceIcon><LoaderCircleIcon className="animate-spin" /></TraceIcon>
    <TraceTitle>Running pnpm test</TraceTitle>
  </TraceLine>
</Trace>
```

| Figma | Code |
|---|---|
| Trace.Line Status done, running, error, pending | `status` on `TraceLine`; done is no status |
| Show icon, Title, Show description | `TraceIcon`, `TraceTitle`, `TraceDescription` |
| Show link arrow | Wrap the line in an `<a>` and end it with `TraceIcon` and `ArrowUpRightIcon` |
| Trace.Trigger Open, State | `TraceCollapsible` (`open`, `defaultOpen`) and `TraceCollapsibleTrigger` |
| Trace.Content | `TraceCollapsibleContent` |

A running title shimmers and stops under reduced motion. `shadcn init` adds `shadcn/tailwind.css` to a project; this component needs it for the shimmer.

Say what happened in the title ("Failed to run pnpm test"), so the state doesn't depend on colour.
