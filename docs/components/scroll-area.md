# Scroll area

shadcn's Base UI Scroll Area, from the Figma kit (Scroll areas page in the Alpha file: `ScrollArea` `2216:1372`, `ScrollArea.Scrollbar` `2216:1315`).

```bash
npx shadcn add kaungu/Wright/scroll-area
```

```tsx
<ScrollArea className="h-72 w-48 rounded-md border border-border">…</ScrollArea>

<ScrollArea className="w-96">
  <div className="flex w-max gap-4">…</div>
  <ScrollBar orientation="horizontal" />
</ScrollArea>
```

| Figma | Code |
|---|---|
| Viewport slot | children |
| Scrollbar: 10 wide, padding 1 (2 on the content side) | `ScrollBar` (`w-2.5 p-px` plus a transparent 1px edge) |
| Thumb: border-opaque, fully round | `bg-border rounded-full` |
| Orientation vertical · horizontal | `orientation` on `ScrollBar` |

Only the viewport's focus ring changed from shadcn (the 3px border-focus-ring). Checked against Figma: 0 mismatches.
