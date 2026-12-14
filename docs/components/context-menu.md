# Context Menu

shadcn's Base UI Context Menu in Wright's look, from the Figma kit (Context menus page in the Alpha file: `ContextMenu.Trigger` `2467:1851`, `ContextMenu.Content` `2467:1872`, built from the Menus page parts, including `Menu.RadioItem` `2467:1871`). A menu that opens where you right-click, or long-press on a touch screen. It has the same parts and look as the [Dropdown Menu](dropdown-menu.md).

```bash
npx shadcn add kaungu/Wright/context-menu
```

```tsx
<ContextMenu>
  <ContextMenuTrigger className="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed border-border">
    Right click here
  </ContextMenuTrigger>
  <ContextMenuContent className="w-48">
    <ContextMenuItem>
      Back
      <ContextMenuShortcut>⌘[</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuCheckboxItem checked>Show Bookmarks</ContextMenuCheckboxItem>
    <ContextMenuSeparator />
    <ContextMenuRadioGroup value="pedro">
      <ContextMenuLabel>People</ContextMenuLabel>
      <ContextMenuRadioItem value="pedro">Pedro Duarte</ContextMenuRadioItem>
      <ContextMenuRadioItem value="colm">Colm Tuite</ContextMenuRadioItem>
    </ContextMenuRadioGroup>
  </ContextMenuContent>
</ContextMenu>
```

| Figma | Code |
|---|---|
| ContextMenu.Trigger: the area you right-click (the dashed box is the example's styling) | `ContextMenuTrigger` (`select-none`) |
| ContextMenu.Content: background-elevated, 1px border-opaque, radius-lg, 4 padding, Shadow/MD | `ContextMenuContent` (opens at the pointer, to the right) |
| Menu.Item: 40 tall, 12 padding and gap, 3. Label/Small (44 with a shortcut) | `ContextMenuItem` (`variant="destructive"`, `inset`) |
| Menu.CheckboxItem: 32 tall, 4. Paragraph/Small, the check before the label | `ContextMenuCheckboxItem` |
| Menu.RadioItem: as the checkbox item, with an 8px content-primary dot | `ContextMenuRadioGroup`, `ContextMenuRadioItem` |
| Menu.GroupLabel: 3. Label/Small | `ContextMenuLabel` |
| Menu.Separator: border-opaque, 4 above and below | `ContextMenuSeparator` |
| Shortcut: 4. Paragraph/X Small, content-secondary | `ContextMenuShortcut` |
| Submenu: chevron trigger, Shadow/LG | `ContextMenuSub`, `ContextMenuSubTrigger`, `ContextMenuSubContent` |

Checked against Figma in Storybook: 0 mismatches.
