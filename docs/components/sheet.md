# Sheet

shadcn's Base UI Sheet in Wright's look, from the Figma kit (Sheets page in the Alpha file: `Sheet.Content` `2453:1967`, `Sheet.Header` `2453:1829`, `Sheet.Title` `2453:1825`, `Sheet.Description` `2453:1827`). A panel that slides in from any edge, for settings, filters or details next to the page. It first shipped so the [Sidebar](sidebar.md) can open as a drawer on phones, and now matches the Figma page.

```bash
npx shadcn add kaungu/Wright/sheet
```

Installs `fancy-button` too.

```tsx
<Sheet>
  <SheetTrigger render={<FancyButton variant="outline">Open</FancyButton>} />
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Edit profile</SheetTitle>
      <SheetDescription>Make changes to your profile here.</SheetDescription>
    </SheetHeader>
    {/* body */}
    <SheetFooter>
      <FancyButton>Save changes</FancyButton>
      <SheetClose render={<FancyButton variant="outline">Close</FancyButton>} />
    </SheetFooter>
  </SheetContent>
</Sheet>
```

| Figma | Code |
|---|---|
| Side Right / Left / Top / Bottom; 384 wide at the side (3/4 of the screen on phones) | `SheetContent side` |
| Panel: background-elevated, Shadow/LG, 1px border-opaque on the open edge (inside stroke), Paragraph/Small, 16 between parts | `SheetContent` (the line is an `::after` inside the edge) |
| Show close button: ghost icon Button, 36, 16 from the corner | `showCloseButton` (default true) |
| Sheet.Header: 16 padding, 6 gap | `SheetHeader` |
| Title 3. Label/Small, content-primary; Description 4. Paragraph/Small, content-secondary | `SheetTitle`, `SheetDescription` |
| Show footer: full-width buttons, 8 apart, 16 padding | `SheetFooter` |
| Overlay: Dialog.Overlay (background-overlay) | built in |

Checked against Figma in Storybook: 0 mismatches.
