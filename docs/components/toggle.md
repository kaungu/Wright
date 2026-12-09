# Toggle

shadcn's Base UI Toggle in Wright's look, from the Figma kit (Toggles page, `Toggle` `2203:1440` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/toggle
```

```tsx
<Toggle aria-label="Bookmark">
  <BookmarkIcon />
  Bookmark
</Toggle>
<Toggle variant="outline" size="sm" defaultPressed>Bold</Toggle>
```

| Figma | Code |
|---|---|
| Variant default · outline | `variant="default" \| "outline"` |
| Size sm · default · lg | `size="sm" \| "default" \| "lg"`: 32, 36, 40 tall |
| State off · hover · on · focus · disabled | `pressed` / `defaultPressed`, pointer hover, keyboard focus, `disabled` |
| Label 3. Label/Small, content-primary; 16 icons | `text-label-sm text-foreground`, `[&_svg]:size-4` |
| Hover and on: background-tertiary | `hover:bg-muted aria-pressed:bg-muted` |
| Outline: border-secondary, Shadow/XS | `border border-input shadow-xs` |
| Focus: border-focus + 3px border-focus-ring | `focus-visible:border-ring ring-3 ring-border-focus-ring` |

Disabled dims to 50%. Checked against Figma: 0 mismatches.
