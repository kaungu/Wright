# Stack trace

An error and where it came from, from the Figma kit (Stack trace page, [`2711:4216`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2711-4216)). Built from [Trace](trace.md).

```bash
npx shadcn add kaungu/Wright/stack-trace
```

```tsx
<StackTrace
  stack={error.stack}
  getFrameHref={(frame) => `vscode://file/${frame.file}:${frame.line}`}
  defaultOpen
/>
```

| Figma | Code |
|---|---|
| Error | The first line of `stack`; `title` replaces the line above it |
| Frames | Read from `stack`, or your own `StackTraceFrame` as children |
| 4 framework frames | Frames from `node_modules` and Node, folded away in `StackTraceFrameworkFrames` |
| Open | `open`, `defaultOpen`, `onOpenChange` |

Without `getFrameHref` the frames are plain lines instead of links.

It reads the stack format of Chrome and Node. For Firefox or Safari stacks, pass the frames as children.
