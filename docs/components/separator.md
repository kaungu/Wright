# Separator

shadcn's Base UI Separator, unchanged, from the Figma kit (Separators page, `Separator` `2156:1792` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/separator
```

```tsx
<Separator />
<Separator orientation="vertical" />
```

| Figma | Code |
|---|---|
| Orientation horizontal · vertical | `orientation` |
| border-opaque (200), border-width-sm | `bg-border`, 1px |

It sizes itself with `data-horizontal:` and `data-vertical:`, the variants `shadcn init` adds to your CSS (from `shadcn/tailwind.css`). Checked against Figma: 0 mismatches.
