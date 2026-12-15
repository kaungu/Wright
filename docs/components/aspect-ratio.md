# Aspect Ratio

shadcn's Aspect Ratio, unchanged, from the Figma kit (Aspect ratios page in the Alpha file: `AspectRatio` `2514:2475`, Ratio 16:9 | 4:3 | 1:1 | 9:16, with a Content slot). It only keeps its content at a ratio; put an image, a video or a map inside.

```bash
npx shadcn add kaungu/Wright/aspect-ratio
```

```tsx
<AspectRatio ratio={16 / 9} className="rounded-lg bg-muted">
  <img src="…" alt="Photo" className="size-full rounded-lg object-cover" />
</AspectRatio>
```

| Figma | Code |
|---|---|
| Ratio 16:9 / 4:3 / 1:1 / 9:16 | `ratio={16 / 9}` and so on |
| Tile: background-tertiary, radius-lg | the docs example's `className="rounded-lg bg-muted"` |
| Content slot | children |

Checked against Figma in Storybook: 0 mismatches.
