# Dropdown menu

shadcn's Base UI Dropdown Menu in Wright's look, from the Figma kit (Menus page in the Alpha file: `Menu.Popup` `119:69`, `Menu.Item` `119:44`, `Menu.CheckboxItem` `119:64`, `Menu.GroupLabel` `119:65`, `Menu.Separator` `119:67`).

```bash
npx shadcn add kaungu/Wright/dropdown-menu
```

```tsx
<DropdownMenu>
  <DropdownMenuTrigger render={<FancyButton variant="outline" />}>Open</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My account</DropdownMenuLabel>
    <DropdownMenuItem>
      <UserIcon /> Profile <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuCheckboxItem checked>Status bar</DropdownMenuCheckboxItem>
    <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

| Figma | Code |
|---|---|
| Menu.Popup: background-elevated, border-opaque, radius-lg, padding 4, Shadow/MD | `bg-popover border border-border rounded-lg p-1 shadow-md` |
| Menu.Item: 40 tall, padding 12, gap 12, radius-sm, 3. Label/Small, 16px icon | `p-3 gap-3 rounded-sm text-label-sm` |
| Item highlighted: background-hover | `data-highlighted:bg-accent` |
| Variant destructive: content-negative, highlight Menu/destructive-highlight | `variant="destructive"`, `bg-(--menu-destructive-highlight)` |
| Shortcut: 4. Paragraph/X Small, content-secondary | `DropdownMenuShortcut` (`text-paragraph-xs text-muted-foreground`) |
| Submenu chevron | `DropdownMenuSubTrigger` |
| Menu.CheckboxItem: 32 tall, padding 6 / 8, gap 8, 4. Paragraph/Small, 16px check first | `DropdownMenuCheckboxItem` |
| Menu.RadioItem (`2467:1871`): as the checkbox item, with an 8px content-primary dot | `DropdownMenuRadioGroup`, `DropdownMenuRadioItem` |
| Menu.GroupLabel: padding 6 / 8, 3. Label/Small | `DropdownMenuLabel` |
| Menu.Separator: 1px border-opaque, 4 above and below | `DropdownMenuSeparator` |
| State disabled: 50% | `disabled` |

This item lives in `registry/wright` because the item layout differs from shadcn's (the indicator comes before the label, and items and checkbox items have different sizes, as in Figma). Menubar reuses it. Checked against Figma: 0 mismatches.

Flags: the example items inside the Figma Menu.Popup are 36 tall (padding 10), but the Menu.Item component is 40 (padding 12); code follows the component. Figma also shows the destructive highlight at a further 10% layer opacity on top of the token; code uses the token as is. Menu.Trigger in Figma is a heading-style trigger; the code trigger is unstyled and takes a `render` prop (a Button, usually).
