# Textarea

shadcn's Textarea in Wright's Input look, from the Figma kit (Inputs page, `Textarea` `115:43` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/textarea
```

```tsx
<Textarea placeholder="Type your message here." />
```

| Figma | Code |
|---|---|
| 320 × 80, padding 8 / 12, radius-lg | `min-h-20 px-3 py-2 rounded-lg`, grows with its content (`field-sizing-content`) |
| background-primary, border-secondary, Skeuo/Inset | `bg-background border-input shadow-skeuo-inset` |
| 4. Paragraph/Small | `text-paragraph-sm` |
| States focus-visible · invalid · disabled | as [Input](input.md) |

Checked against Figma: 0 mismatches.
