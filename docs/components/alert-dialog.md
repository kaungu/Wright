# Alert Dialog

shadcn's Base UI Alert Dialog in Wright's look, from the Figma kit (Alert dialogs page in the Alpha file: `AlertDialog.Content` `2445:1941`, `AlertDialog.Header` `2445:1854`, `AlertDialog.Media` `2445:1835`, `AlertDialog.Title` `2445:1825`, `AlertDialog.Description` `2445:1827`). Use it to confirm an action that can't be undone; for anything else use Dialog.

```bash
npx shadcn add kaungu/Wright/alert-dialog
```

```tsx
<AlertDialog>
  <AlertDialogTrigger render={<FancyButton variant="outline" />}>Show Dialog</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

| Figma | Code |
|---|---|
| Overlay: Dialog.Overlay (background-overlay, Overlay/Backdrop) | `bg-background-overlay backdrop-blur-xs`, as Dialog |
| AlertDialog.Content Size Default, Desktop: 512 wide, padding 24, gap 24, radius-xl, background-elevated, 1px border-opaque inside stroke | `size="default"`: `sm:max-w-lg p-6 gap-6 rounded-xl bg-popover`, the border drawn inside the edge (an `::after`) |
| Size Default, Mobile and Size Small: 320 wide, header centred | `max-w-xs` below 640px and at `size="sm"` |
| AlertDialog.Footer: 8 apart, right-aligned; stacked on Mobile (main action on top); two columns at Small | `AlertDialogFooter`: `sm:flex-row sm:justify-end`, `flex-col-reverse` on phones, `grid-cols-2` at `sm` |
| Buttons: Button Small (36), outline Cancel, default Continue | `AlertDialogCancel` (outline), `AlertDialogAction` (default); both Wright Fancy buttons |
| AlertDialog.Header Align Start / Center, gap 6; media 24 from the text | `AlertDialogHeader` (`gap-1.5`, `gap-x-6` with media) |
| AlertDialog.Title: 3. Label/Large, content-primary | `AlertDialogTitle` (`text-label-lg text-foreground`) |
| AlertDialog.Description: 4. Paragraph/Small, content-secondary | `AlertDialogDescription` |
| AlertDialog.Media Variant Default: 64, radius-md, background-tertiary, 32 icon in content-primary | `AlertDialogMedia` (`variant="default"`) |
| AlertDialog.Media Variant Destructive: Menu/destructive-highlight, icon in content-negative | `AlertDialogMedia variant="destructive"` (a Wright prop; shadcn's docs set these colours with classes) |

Checked against Figma in Storybook: 0 mismatches.
