# Sheet

shadcn's Sheet: a panel that slides in from any edge. **The Figma kit has no Sheet yet (Wright gap).** It ships so the [Sidebar](sidebar.md) can open as a drawer on phones, and is upstream's vega Sheet with Wright text styles.

```bash
npx shadcn add kaungu/Wright/sheet
```

Installs `button` too.

```tsx
<Sheet>
  <SheetTrigger render={<Button variant="outline">Open</Button>} />
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Edit profile</SheetTitle>
      <SheetDescription>Make changes to your profile here.</SheetDescription>
    </SheetHeader>
  </SheetContent>
</Sheet>
```

| Part | Code |
|---|---|
| Panel: popover fill, 1px border on the open edge, Shadow/LG, Paragraph/Small | `SheetContent` (`side` top · right · bottom · left; `showCloseButton`) |
| Title: Label/Medium, content-primary | `SheetTitle` |
| Description: Paragraph/Small, content-secondary | `SheetDescription` |
| Close: Wright ghost icon Button | built in, top right |
| Backdrop: black at 10% with a small blur | built in |

When the kit gets a Sheet design, this item will be matched to it like the others.
