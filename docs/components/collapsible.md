# Collapsible

shadcn's Base UI Collapsible, unchanged, from the Figma kit (Collapsibles page in the Alpha file: `Collapsible` `2463:1888`, State Closed | Open). It is behaviour only: a trigger that shows or hides a panel. For a stack of sections where one opens at a time, use Accordion.

```bash
npx shadcn add kaungu/Wright/collapsible
```

```tsx
<Collapsible className="flex w-88 flex-col gap-2">
  <div className="flex items-center justify-between gap-4 px-4">
    <h4 className="text-label-sm-strong text-foreground">Order #4189</h4>
    <CollapsibleTrigger render={<FancyButton variant="ghost" size="icon-sm" />}>
      <ChevronsUpDownIcon />
      <span className="sr-only">Toggle details</span>
    </CollapsibleTrigger>
  </div>
  {/* Peek: always visible */}
  <CollapsibleContent className="flex flex-col gap-2">…</CollapsibleContent>
</Collapsible>
```

| Figma | Code |
|---|---|
| State Closed / Open | `open` / `defaultOpen` on `Collapsible`, or the trigger |
| Header: 3.1 Label Strong/Small title, 16 in from the sides; trigger is the ghost Button Small Square (36) with chevrons-up-down | Built from Wright parts in the example (`text-label-sm-strong`, `FancyButton variant="ghost" size="icon-sm"`) |
| Peek and Collapsible.Content slots, 8 apart; rows radius-md with a border-opaque line, 8 × 16 padding | `CollapsibleContent` plus your own rows (`rounded-md border border-border px-4 py-2`) |

Checked against Figma in Storybook: 0 mismatches.
