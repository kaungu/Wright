# Resizable

shadcn's Resizable (built on `react-resizable-panels` v4, vega), unchanged, from the Figma kit (Resizables page in the Alpha file: `Resizable.PanelGroup` `2512:2590` Layout Horizontal | Vertical | Nested, `Resizable.Panel` `2512:2474`, `Resizable.Handle` `2512:2467` Orientation × State, With handle). shadcn's vega classes already use the tokens Figma uses, so no class changes were needed.

```bash
npx shadcn add kaungu/Wright/resizable
```

```tsx
<div className="h-50 w-96">
  <ResizablePanelGroup orientation="horizontal" className="rounded-lg border border-border">
    <ResizablePanel defaultSize="25%">…</ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel defaultSize="75%">…</ResizablePanel>
  </ResizablePanelGroup>
</div>
```

The group fills its parent (the library sets `height: 100%` inline), so size it with a wrapper, or give a panel's content a height as shadcn's demo does.

| Figma | Code |
|---|---|
| Layout Horizontal / Vertical / Nested | `orientation`, and a group inside a panel |
| Handle: 1px border-opaque | `ResizableHandle` (`bg-border`, a 4px hit area) |
| With handle: 4 × 24 grip, border-opaque, radius-lg | `withHandle` |
| State focus-visible: 1px border-focus ring | keyboard focus (arrow keys resize) |
| PanelGroup frame: radius-lg with a border-opaque line; panels padded 24 | the docs example: `rounded-lg border border-border`, `p-6` in each panel |

Checked against Figma in Storybook: 0 mismatches.
