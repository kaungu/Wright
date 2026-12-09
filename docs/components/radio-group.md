# Radio group

shadcn's Base UI Radio Group in Wright's look, from the Figma kit (Radio groups page in the Alpha file: `Radio` `111:46`, `RadioGroup` `111:81`).

```bash
npx shadcn add kaungu/Wright/radio-group
```

```tsx
<RadioGroup defaultValue="comfortable">
  <div className="flex items-center gap-3">
    <RadioGroupItem value="comfortable" id="comfortable" />
    <Label htmlFor="comfortable">Comfortable</Label>
  </div>
</RadioGroup>
```

| Figma | Code |
|---|---|
| Root: 16, fully round, background-primary, border-secondary, Skeuo/Inset | `RadioGroupItem` (`size-4 rounded-full bg-background border-input shadow-skeuo-inset`) |
| Checked: an 8px background-inverse-primary dot, the circle keeps its fill | `data-checked` (indicator `size-2 bg-primary`) |
| State focus-visible: border-focus + 3px border-focus-ring | keyboard focus |
| State invalid: border-negative + 3px border-negative-focus-ring | `aria-invalid` |
| State disabled: 50% | `disabled` (on the item or the group) |
| Label 12 away, 3. Label/Small | `gap-3` on the row + Label (composition) |
| Layout vertical: gap 12 · horizontal: gap 24 | default `grid gap-3` · `className="flex gap-6"` |

shadcn fills the whole circle when checked; Figma keeps the circle white with a dark dot, and code follows Figma. Disabled dims through `data-disabled`, because Base UI renders the radio as a `<span>`. Checked against Figma: 0 mismatches.
