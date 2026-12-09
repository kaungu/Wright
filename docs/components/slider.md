# Slider

shadcn's Base UI Slider in Wright's look, from the Figma kit (Sliders page, `Slider` `133:312` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/slider
```

```tsx
<Slider defaultValue={[50]} max={100} step={1} />
<Slider defaultValue={[25, 75]} />   {/* a range: one thumb per value */}
<Slider defaultValue={[50]} disabled />
```

| Figma | Code |
|---|---|
| Type single · range | one value or two in `value` / `defaultValue` |
| Value | `value` / `defaultValue`, with `min`, `max`, `step` |
| State default · hover · focus · disabled | pointer hover, keyboard focus, `disabled` |
| Track 6 tall, radius-full, background-tertiary | `h-1.5 rounded-full bg-muted` |
| Range background-inverse-primary | `bg-primary` |
| Thumb 16, background-primary, 1px border-inverse-primary, Shadow/SM | `size-4 bg-background border border-primary shadow-sm` |
| Hover and focus: 4px border-focus-ring | `hover:ring-4 has-[:focus-visible]:ring-4 ring-border-focus-ring` |
| Height 16 | `data-horizontal:min-h-4` on the control |

Base UI focuses a hidden input inside the thumb, so keyboard focus is caught with `has-[:focus-visible]`. Base UI positions the thumb absolutely, so the control gets a 16px minimum height to take the same room as the Figma component (upstream's slider is only the track's 6px tall). Disabled dims to 50%. Checked against Figma: 0 mismatches.
