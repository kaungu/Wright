# Hover card

shadcn's Base UI Hover Card (Base UI `PreviewCard`) in Wright's look, from the Figma kit (Hover cards page, `HoverCard.Popup` `2214:1724` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/hover-card
```

```tsx
<HoverCard>
  <HoverCardTrigger render={<FancyButton variant="link" />}>@wright</HoverCardTrigger>
  <HoverCardContent>…</HoverCardContent>
</HoverCard>
```

| Figma | Code |
|---|---|
| HoverCard.Popup: 256 wide, padding 16, radius-lg, background-elevated, border-opaque, Shadow/MD | `w-64 p-4 rounded-lg bg-popover border border-border shadow-md` |
| Content slot, 4. Paragraph/Small | children, `text-paragraph-sm` |
| Side and offset | `side` (bottom), `sideOffset` (4) |

What goes inside is free, as the Figma slot is. Checked against Figma: 0 mismatches.
