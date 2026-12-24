# Queue

An agent's to-do list, from the Figma kit (Queue page: Queue [`2711:3848`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2711-3848), Queue.Group [`2711:3746`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2711-3746)). Built from [Trace](trace.md).

```bash
npx shadcn add kaungu/Wright/queue
```

```tsx
<Queue>
  <QueueGroup count={2}>
    <QueueItem status="in-progress" title="Read the theme from a cookie" />
    <QueueItem title="Add tests for the combobox">Typing, clearing and keyboard selection.</QueueItem>
  </QueueGroup>
  <QueueGroup status="completed" count={1}>
    <QueueItem status="completed" title="Add a dark variant to the theme tokens" />
  </QueueGroup>
</Queue>
```

| Figma | Code |
|---|---|
| Queue.Group | `QueueGroup` with `status` pending (the default) or completed |
| 3 to do, 1 completed | Written for you from `count`; `title` replaces it |
| Tasks | `QueueItem` with `status` pending, in-progress or completed. An item with children opens |

Leave a group out when it has nothing in it.
