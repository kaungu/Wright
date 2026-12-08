# Field

shadcn's Field with Wright's text styles, from the Figma kit (Inputs page, `Field` `115:68` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/field
```

```tsx
<Field data-invalid>
  <FieldLabel htmlFor="email">Email</FieldLabel>
  <Input id="email" aria-invalid />
  <FieldError>Enter a valid email address.</FieldError>
</Field>
```

| Figma | Code |
|---|---|
| Label → Control → Description, gap 8 | `Field` (`gap-2`) with `FieldLabel`, a control and `FieldDescription` |
| Label: 3. Label/Small | `FieldLabel` uses [Label](label.md) |
| Description: 4. Paragraph/Small, content-secondary | `FieldDescription` (`text-paragraph-sm text-muted-foreground`) |
| State invalid: label and error in content-negative | `data-invalid` on `Field`, `FieldError` (`text-destructive`) |
| State disabled: label, control and description at 50% | `data-disabled` on `Field` and `disabled` on the control |

Also from shadcn, with Wright text styles: `FieldSet`, `FieldLegend` (Label/Medium, or Label/Small as `variant="label"`), `FieldGroup`, `FieldContent`, `FieldTitle`, `FieldSeparator`, and the horizontal and responsive orientations. Figma only draws the vertical field. Checked against Figma: 0 mismatches.
