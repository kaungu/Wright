# Combobox

shadcn's Base UI Combobox in Wright's look, from the Figma kit (Comboboxes page in the Alpha file: `Combobox.Input` `2473:1956`, `Combobox.Item` `2473:1969`, `Combobox.Content` `2473:1976`, `Combobox.Label` `2473:1972`, `Combobox.Separator` `2473:1974`, `Combobox.Empty` `2473:1970`, `Combobox.Chips` `2473:2007`, `Combobox.Chip` `2473:2000`). A text field with a filtered list of options, for one choice or many.

```bash
npx shadcn add kaungu/Wright/combobox
```

Installs `input-group` too.

```tsx
const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"]

<Combobox items={frameworks}>
  <ComboboxInput placeholder="Select a framework" />
  <ComboboxContent>
    <ComboboxEmpty>No items found.</ComboboxEmpty>
    <ComboboxList>
      {(item) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}
    </ComboboxList>
  </ComboboxContent>
</Combobox>
```

| Figma | Code |
|---|---|
| Combobox.Input State default / focus-visible / disabled / invalid; Show trigger, Show clear | `ComboboxInput` (`showTrigger`, `showClear`, `disabled`, `aria-invalid`): the Wright Input Group with a 24 ghost trigger |
| Combobox.Content: background-elevated, 1px border-opaque, radius-lg, Shadow/MD, 4 padding | `ComboboxContent`, `ComboboxList` |
| Combobox.Item State default / highlighted (background-hover) / disabled; Selected shows a check on the right: 32 tall, 3. Label/Small | `ComboboxItem` |
| Combobox.Label: 4. Paragraph/X Small, content-secondary | `ComboboxGroup`, `ComboboxLabel`, `ComboboxCollection` |
| Combobox.Separator: border-opaque, edge to edge | `ComboboxSeparator` |
| Combobox.Empty: 4. Paragraph/Small, content-secondary, centred | `ComboboxEmpty` |
| Combobox.Chips: 6 padding and gap, radius-lg, border-secondary line inside the edge | `ComboboxChips` (with `useComboboxAnchor` for the popup) |
| Combobox.Chip: 24 tall, 3. Label/X Small on background-tertiary, a 24 remove button at 50% | `ComboboxChip` (`showRemove`), `ComboboxChipsInput` |

The popup follows shadcn: it lines up with the text input and is 28 wider than it, so it is about as wide as the field (Figma draws it 28 wider than the whole field). Checked against Figma in Storybook: 0 other mismatches.
