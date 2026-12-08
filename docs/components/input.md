# Input

shadcn's Base UI Input in Wright's look, from the Figma kit (Inputs page, `Input` `115:30` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/input
```

```tsx
<Input type="email" placeholder="Email" />
<Input aria-invalid />
<Input disabled />
```

| Figma | Code |
|---|---|
| Height Control/control-height (36) | `h-(--control-height)`, follows `data-control-size` like the Button |
| Padding 12, radius-lg (10) | `px-3 rounded-lg` |
| background-primary, border-secondary, Skeuo/Inset | `bg-background border-input shadow-skeuo-inset` |
| 4. Paragraph/Small; placeholder content-secondary, value content-primary | `text-paragraph-sm`, `placeholder:text-muted-foreground`, `text-foreground` |
| State focus-visible: border-focus + 3px border-focus-ring | `focus-visible:border-ring ring-3 ring-border-focus-ring` |
| State invalid: border-negative + 3px border-negative-focus-ring | `aria-invalid:border-destructive ring-border-negative-focus-ring` |
| State disabled: opacity 50% | `disabled:opacity-50` |
| Icon start · Icon end | an [Input Group](input-group.md) addon |

Checked against Figma: 0 mismatches.
