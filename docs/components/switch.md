# Switch

The Wright Switch from the Figma kit (Switches page, `Switch` `113:50` in the Alpha file), on shadcn's Base UI Switch. It keeps shadcn's element, data-slots and `size` prop, and adds the kit's other properties as props.

```bash
npx shadcn add kaungu/Wright/switch
```

```tsx
<div className="flex items-center gap-2">
  <Switch id="airplane" />
  <Label htmlFor="airplane">Airplane mode</Label>
</div>
<Switch variant="skeuomorphic" thumb="oval" defaultChecked />
<Switch theme="brand" size="sm" defaultChecked />
```

| Figma | Code |
|---|---|
| Type default · brand | `theme="default" \| "brand"` (sets `data-switch-theme`, the 7. Switch mode) |
| Style classic · skeuomorphic | `variant="classic" \| "skeuomorphic"` |
| Thumb circle · oval | `thumb="circle" \| "oval"` |
| Size Small · X Small | `size="default" \| "sm"`: 32 × 18 and 24 × 14 (oval 40 × 18 and 30 × 14) |
| Checked true · false | `checked` / `defaultChecked` |
| State default · focus · disabled | keyboard focus, `disabled` |
| Classic track Switch/track-off · track-on, Skeuo/Inset | `bg-(--switch-track-off)` / `bg-(--switch-track-on)`, `shadow-skeuo-inset` |
| Classic thumb Switch/thumb-off · thumb-on | `bg-(--switch-thumb-off)` / `bg-(--switch-thumb-on)` |
| Skeuomorphic track and thumb (inset track, Switch/sheen-on, raised gradient thumb) | `switch-skeuo`, in the item's CSS |
| Thumb travel 14 (Small) · 10 (X Small) | `translate-x-3.5` / `translate-x-2.5` |
| Focus: border-focus + 3px border-focus-ring | `focus-visible:border-ring ring-3 ring-border-focus-ring` |

The brand theme takes its colour from the 8. Brand colour mode, so a `data-brand` wrapper switches it. Disabled dims to 50%. Checked against Figma: 0 mismatches.

Not a multiple of 4: the X Small oval track is 30 wide and the thumbs travel 14 and 10, as drawn in Figma.
