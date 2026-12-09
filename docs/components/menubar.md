# Menubar

shadcn's Base UI Menubar in Wright's look, from the Figma kit (Menubars page in the Alpha file: `Menubar` `2233:1302`, `Menubar.Trigger` `2233:1188`, `Menubar.Content` `2233:1197`).

```bash
npx shadcn add kaungu/Wright/menubar
```

Installs `dropdown-menu` too: the menus reuse its parts.

```tsx
<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New tab <MenubarShortcut>⌘T</MenubarShortcut></MenubarItem>
      <MenubarSeparator />
      <MenubarCheckboxItem checked>Show bookmarks</MenubarCheckboxItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

| Figma | Code |
|---|---|
| Bar: 36 tall, padding 4, gap 4, radius-md, border-opaque, Shadow/XS | `h-9 p-1 gap-1 rounded-md border border-border shadow-xs` |
| Menubar.Trigger: padding 6 / 8, radius-sm, 3. Label/Small; open background-tertiary | `px-2 py-1.5 rounded-sm text-label-sm`, `data-popup-open:bg-muted` |
| Menubar.Content: the Menu.Popup, 144 wide minimum | `MenubarContent` (`min-w-36`) |
| Items, checkbox items, labels, separators, shortcuts | the Dropdown menu parts |

Checked against Figma: 0 mismatches.
