# Accordion

shadcn's Base UI Accordion in Wright's look, from the Figma kit (Accordions page in the Alpha file: `Accordion` `2428:2029`, `Accordion.Item` `2428:2028`, `Accordion.Trigger` `2428:2011`).

```bash
npx shadcn add kaungu/Wright/accordion
```

```tsx
<Accordion defaultValue={["a"]}>
  <AccordionItem value="a">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>Yes. It adheres to the WAI-ARIA design pattern.</AccordionContent>
  </AccordionItem>
  …
</Accordion>
```

| Figma | Code |
|---|---|
| Accordion: Items slot | `Accordion` (`multiple` lets several items open at once) |
| Accordion.Item: Open, Divider (Separator, border-opaque) | `AccordionItem`: a `border-border` line under every item but the last |
| Accordion.Trigger: 48 tall, padding 16 top and bottom, radius-md, 3. Label/Small, content-primary | `AccordionTrigger` (padding 16 less its 1px transparent border, which carries the focus colour) |
| Chevron: chevron-down closed, chevron-up open, 16, content-secondary | Lucide `ChevronDownIcon` / `ChevronUpIcon`, `text-muted-foreground` |
| State hover: title underlined | `hover:underline`, 4px below the text like the link Button |
| State focus-visible: border-focus + Focus/Ring | `focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-border-focus-ring` |
| State disabled: 50% opacity | `disabled` on the item |
| Accordion.Content slot: padding-bottom 16, 4. Paragraph/Small | `AccordionContent` (`pb-4`, `text-paragraph-sm`), animated open and closed |

The panel animates with the `accordion-down` and `accordion-up` keyframes from `shadcn/tailwind.css`, which `shadcn init` adds to a project.

Checked against Figma in Storybook: 0 mismatches.
