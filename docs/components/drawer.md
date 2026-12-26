# Drawer

shadcn's Base UI Drawer in Wright's look, from the Figma kit (Drawers page in the Alpha file: `Drawer.Content` `2472:1966`, `Drawer.Header` `2472:1865`, `Drawer.Title` `2472:1851`, `Drawer.Description` `2472:1853`). A panel that slides in from an edge and can be swiped away. Use it on phones and tablets; on a desktop, a [Dialog](dialog.md) or [Sheet](sheet.md) usually fits better.

```bash
npx shadcn add kaungu/Wright/drawer
```

```tsx
<Drawer>
  <DrawerTrigger render={<FancyButton variant="outline">Open Drawer</FancyButton>} />
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Move Goal</DrawerTitle>
      <DrawerDescription>Set your daily activity goal.</DrawerDescription>
    </DrawerHeader>
    {/* body */}
    <DrawerFooter>
      <FancyButton>Submit</FancyButton>
      <DrawerClose render={<FancyButton variant="outline">Cancel</FancyButton>} />
    </DrawerFooter>
  </DrawerContent>
</Drawer>
```

| Figma | Code |
|---|---|
| Direction Down / Up / Left / Right | `swipeDirection` on `Drawer` (default `down`) |
| Panel: background-elevated, radius-xl on the open corners, 1px border-opaque on the open edge (inside stroke), Paragraph/Small, 16 between header, body and footer | `DrawerContent` |
| Show swipe handle: a 100 × 6 background-tertiary bar in a 12 strip | built in; shows on touch screens only (phones, iPads) and hides when a mouse or trackpad is the main pointer (Ryan, 14 Dec). `showSwipeHandle={false}` drops it everywhere |
| Drawer.Header: 16 padding, centred for Down and Up, left-aligned for Left and Right | `DrawerHeader` |
| Title 3. Label/Small; Description 4. Paragraph/Small, content-secondary | `DrawerTitle`, `DrawerDescription` |
| Footer: full-width buttons, 8 apart | `DrawerFooter` |
| Overlay: Dialog.Overlay (background-overlay) | built in |

Checked against Figma in Storybook, with a mouse and with touch: 0 mismatches.
