# Confirmation

Asks before an agent runs something that can't be undone, from the Figma kit (Confirmation page, [`2712:2588`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-2588)). Built from [Item](item.md), [Fancy button](fancy-button.md) and [Trace](trace.md).

```bash
npx shadcn add kaungu/Wright/confirmation
```

```tsx
<Confirmation
  status="requested"
  action="rm -rf dist"
  description="The command runs in this project."
  onDeny={deny}
  onApprove={approve}
/>
```

| Figma | Code |
|---|---|
| Status requested | An outline Item with Deny and Approve |
| Status running, approved, denied, failed | One line: Running, Ran, Denied or Failed to run, then the `action` |
| Title, description, icon | `title` replaces the words around `action`; `description`, `icon` |
| Deny, Approve | `onDeny`, `onApprove`, `denyLabel`, `approveLabel` |

Name the exact command or file in `action`, so people know what they're saying yes to.
