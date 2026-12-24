# Empty

shadcn's Empty in Wright's look, from the Figma kit (Empty states page in the Alpha file: `Empty` `2461:1925`, `Empty.Header` `2461:1854`, `Empty.Media` `2461:1851`). Use it where a list, table or page has nothing to show yet.

```bash
npx shadcn add kaungu/Wright/empty
```

```tsx
<Empty variant="outline">
  <EmptyHeader>
    <EmptyMedia variant="icon"><FolderCodeIcon /></EmptyMedia>
    <EmptyTitle>No Projects Yet</EmptyTitle>
    <EmptyDescription>Get started by creating your first project.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent className="flex-row justify-center gap-2">
    <FancyButton>Create Project</FancyButton>
    <FancyButton variant="outline">Import Project</FancyButton>
  </EmptyContent>
</Empty>
```

| Figma | Code |
|---|---|
| Empty: padding 48, gap 16, radius-lg, centred | `Empty` (`p-12 gap-4 rounded-lg`) |
| Variant Default / Outline (1px dashed border-opaque, inside stroke) | `variant="default"` / `variant="outline"` (a Wright prop; the dashed line is drawn inside the edge). shadcn's `className="border"` still works |
| Empty.Header: 384 wide, gap 8 | `EmptyHeader` (`max-w-sm gap-2`) |
| Empty.Media: 40, radius-lg, background-tertiary, 24 icon in content-primary, 8 below | `EmptyMedia variant="icon"` |
| Title: 3. Label/Large, content-primary | `EmptyTitle` (`text-label-lg text-foreground`) |
| Description: 4. Paragraph/Small, content-secondary | `EmptyDescription` |
| Empty.Content slot, gap 16 | `EmptyContent` |
| Show link: link Button with arrow-up-right | A Wright `FancyButton variant="link"` in the example |

Checked against Figma in Storybook: 0 mismatches.
