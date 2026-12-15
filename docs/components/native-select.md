# Native Select

shadcn's Native Select (vega) in the Input's look, from the Figma kit (Native selects page in the Alpha file: `NativeSelect` `2502:2827`, Size Default | Small × State default | focus-visible | disabled | invalid). It is the browser's own `<select>`, so the option list is the system one. Use it on phones and in dense forms; use Select when the popup itself needs Wright styling.

```bash
npx shadcn add kaungu/Wright/native-select
```

```tsx
<NativeSelect>
  <NativeSelectOption value="">Select status</NativeSelectOption>
  <NativeSelectOption value="todo">Todo</NativeSelectOption>
  <NativeSelectOption value="done">Done</NativeSelectOption>
</NativeSelect>
```

| Figma | Code |
|---|---|
| Size Default (36) / Small (32) | `size="default"` / `size="sm"` |
| background-primary, border-secondary, Skeuo/Inset, radius-lg, padding 12 | `bg-background border-input shadow-skeuo-inset rounded-lg pl-3`, `pr-9` leaves room for the chevron |
| Value: 4. Paragraph/Small, content-primary | `text-paragraph-sm text-foreground` |
| Chevron: 16px chevron-down, content-secondary, 12 from the right | `ChevronDownIcon` `size-4 text-muted-foreground right-3` |
| State focus-visible: border-focus + focus ring | `focus-visible:border-ring focus-visible:ring-3 ring-border-focus-ring` |
| State invalid: border-negative + negative ring | `aria-invalid` |
| State disabled: 50% | `disabled` on the select dims the wrapper |
| Option groups | `NativeSelectOptGroup` |

Checked against Figma in Storybook: 0 mismatches.
