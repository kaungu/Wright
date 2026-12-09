# Label

shadcn's Label with Wright's text style, from the Figma kit (Labels page, `Label` `2164:1018` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/label
```

```tsx
<Label htmlFor="email">Email</Label>
```

| Figma | Code |
|---|---|
| 3. Label/Small, content-primary | `text-label-sm text-foreground` |
| Gap 8 (icon or control inside the label) | `gap-2` |
| State disabled: opacity 50% | next to a disabled control (`peer-disabled`, `peer-data-disabled`) or inside `data-disabled="true"` |

Checked against Figma: 0 mismatches.
