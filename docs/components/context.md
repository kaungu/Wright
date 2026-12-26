# Context

How full the model's context is, from the Figma kit (Context page: Context [`2712:2759`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-2759), Context.Usage [`2712:2662`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-2662)). Built from [Hover card](hover-card.md) and [Progress](progress.md).

```bash
npx shadcn add kaungu/Wright/context
```

```tsx
<Context
  used={10660}
  limit={128000}
  rows={[
    { label: "Input", value: 8420 },
    { label: "Output", value: 1260 },
    { label: "Reasoning", value: 980 },
  ]}
/>
```

| Figma | Code |
|---|---|
| 8% context | Worked out from `used` and `limit`; `children` replaces it |
| Context.Usage | `ContextUsage`, to show the same numbers somewhere else |
| Open | `open`, `defaultOpen`, `onOpenChange` |

The card opens on hover and keyboard focus, not on touch. On a phone, show `ContextUsage` in a menu or a sheet.
