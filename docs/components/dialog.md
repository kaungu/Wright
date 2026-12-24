# Dialog

shadcn's Base UI Dialog in Wright's look, from the Figma kit (Dialogs page in the Alpha file: `Dialog.Content` `2426:2077`, `Dialog.Header` `2426:1976`, `Dialog.Title` `2426:1972`, `Dialog.Description` `2426:1974`, `Dialog.Overlay` `2426:1981`).

```bash
npx shadcn add kaungu/Wright/dialog
```

```tsx
<Dialog>
  <DialogTrigger render={<FancyButton variant="outline" />}>Edit profile</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>Make changes to your profile here.</DialogDescription>
    </DialogHeader>
    …
    <DialogFooter>
      <DialogClose render={<FancyButton variant="outline" />}>Cancel</DialogClose>
      <FancyButton>Save changes</FancyButton>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

| Figma | Code |
|---|---|
| Dialog.Overlay: background-overlay (black 10%), Overlay/Backdrop (overlay-blur) | `bg-background-overlay backdrop-blur-xs` (the `overlay-blur` token, 4px in CSS) |
| Dialog.Content Desktop: 448 wide, padding 24, gap 24, radius-xl, background-elevated, 1px border-opaque inside stroke, no shadow | `sm:max-w-md p-6 gap-6 rounded-xl bg-popover`, a 1px `border-border` line drawn inside the edge (an `::after`, like Figma's inside stroke) |
| Dialog.Content Mobile: 328 on a 360 screen, footer stacked with the main action on top | Below 640px the popup is 16 in from each edge and the footer is `flex-col-reverse` |
| Show close button: ghost Button Small Square (36), 16 from the corner | `showCloseButton` (default on): Wright's `FancyButton variant="ghost" size="icon-sm"` at `top-4 right-4` |
| Dialog.Header: gap 8 | `DialogHeader` (`gap-2`) |
| Dialog.Title: 3. Label/Small, content-primary | `DialogTitle` (`text-label-sm text-foreground`) |
| Dialog.Description: 4. Paragraph/Small, content-secondary | `DialogDescription` |
| Show footer (Dialog.Footer slot, actions 8 apart, right-aligned) | `DialogFooter`; `showCloseButton` adds an outline Close button |

Checked against Figma in Storybook: 0 mismatches.
