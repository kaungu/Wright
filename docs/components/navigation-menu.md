# Navigation menu

shadcn's Base UI Navigation Menu in Wright's look, from the Figma kit (Navigation menus page in the Alpha file: `NavigationMenu` `2230:1322`, `NavigationMenu.Trigger` `2230:1202`, `NavigationMenu.Link` `2230:1247`, `NavigationMenu.Popup` `2230:1256`).

```bash
npx shadcn add kaungu/Wright/navigation-menu
```

```tsx
<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Components</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="/docs/alert">Alert</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="/docs" active>Docs</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
```

| Figma | Code |
|---|---|
| Trigger: 36 tall, padding 8 / 16, radius-md, 3. Label/Small, 12px chevron | `h-9 px-4 py-2 rounded-md text-label-sm`, `size-3` chevron |
| Trigger hover: background-tertiary · popup-open: background-secondary | `hover:bg-muted`, `data-popup-open:bg-background-secondary` |
| Trigger focus: 3px border-focus-ring | `focus-visible:ring-3 ring-border-focus-ring` |
| Trigger disabled: 50% | `disabled` |
| Link: padding 8, gap 6, radius-sm, 3. Label/Small, 16px icon | `p-2 gap-1.5 rounded-sm text-label-sm` |
| Link active: background-secondary | `active` |
| Popup: background-elevated, radius-lg, Shadow/SM, 1px border-opaque, padding 8 (10 right) | `bg-popover rounded-lg shadow-sm ring-1 ring-border`, `p-2 pr-2.5` |

Checked against Figma: 0 mismatches.

Flags: the popup's 1px edge is a ring, not a border, so Base UI's measured panel size stays exact (it looks the same). Figma shows the trigger focus ring at a further 50% layer opacity on top of the token; code uses the token as is.
