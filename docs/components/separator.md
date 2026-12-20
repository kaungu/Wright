# Separator

shadcn's Base UI Separator from the Figma kit (Separators page, `Separator` `2156:1792` in the Alpha file), plus Figma's labelled divider.

```bash
npx shadcn add kaungu/Wright/separator
```

```tsx
<Separator />
<Separator orientation="vertical" />
<Separator label="or" />
```

| Figma | Code |
|---|---|
| Orientation horizontal · vertical | `orientation` |
| border-opaque (200), border-width-sm | `bg-border`, 1px |
| Show label + Label (horizontal only, kit v0.26.0) | `label` |
| Label: 3. Label/X Small, content-secondary | `text-label-xs text-muted-foreground` |
| Gap between lines and label: spacing-lg (12) | `gap-3` |

It sizes itself with `data-horizontal:` and `data-vertical:`, the variants `shadcn init` adds to your CSS (from `shadcn/tailwind.css`). Checked against Figma: 0 mismatches.

`label` is a Wright addition: shadcn has no labelled separator. It renders two Separators with the label between them in a `flex items-center gap-3` row; without it, Separator is upstream as it is.
