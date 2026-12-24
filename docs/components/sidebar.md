# Sidebar

shadcn's Sidebar matched to the Figma kit (Sidebars page in the Alpha file: `Sidebar` `2243:1763`, `Sidebar.MenuButton` `2239:1350`, `Sidebar.MenuBadge` `2239:1182`, `Sidebar.MenuSubButton` `2239:1385`, `Sidebar.MenuSub` `2239:1394`, `Sidebar.GroupLabel` `2239:1410`, `Sidebar.Trigger` `2239:1420`).

```bash
npx shadcn add kaungu/Wright/sidebar
```

Installs `fancy-button`, `input`, `separator`, `sheet`, `skeleton`, `tooltip` and the `use-mobile` hook too.

```tsx
<SidebarProvider>
  <Sidebar variant="sidebar" collapsible="icon">
    <SidebarHeader>…team switcher (a size="lg" SidebarMenuButton)…</SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Platform</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton isActive tooltip="Playground"><SquareTerminalIcon /><span>Playground</span></SidebarMenuButton>
            <SidebarMenuSub>
              <SidebarMenuSubItem><SidebarMenuSubButton href="/history">History</SidebarMenuSubButton></SidebarMenuSubItem>
            </SidebarMenuSub>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter>…user (a size="lg" SidebarMenuButton)…</SidebarFooter>
    <SidebarRail />
  </Sidebar>
  <SidebarInset>
    <header><SidebarTrigger /></header>
  </SidebarInset>
</SidebarProvider>
```

| Figma | Code |
|---|---|
| Sidebar Variant sidebar · floating · inset | `variant` on `Sidebar` |
| State expanded (256) · collapsed (48) | `SidebarProvider` `open` / `defaultOpen`, `collapsible="icon"` (also `offcanvas`, `none`); ⌘B / Ctrl+B toggles |
| Fill background-secondary; sidebar: 1px border-opaque edge; floating: 1px inside border, radius-lg, Shadow/SM | `bg-sidebar`, `border-sidebar-border`, `rounded-lg shadow-sm` |
| Header, Footer, Group: padding 8; Content gap 8; Menu gap 4 | `SidebarHeader`, `SidebarFooter`, `SidebarGroup` (`p-2`), `SidebarContent` (`gap-2`), `SidebarMenu` (`gap-1`) |
| MenuButton default 32, padding 8, gap 8, radius-md, 3. Label/Small | `SidebarMenuButton` (`size="default"`, `text-label-sm`) |
| MenuButton sm 28, padding 6 × 8, 3. Label/X Small | `size="sm"` |
| MenuButton lg 48 (logo 32, radius-lg, inverse-primary; label + description) | `size="lg"`; 32 square with no padding when collapsed |
| Variant outline: background-primary, 1px border-opaque; hover and active background-hover | `variant="outline"` |
| State hover · active: background-hover | hover, `isActive` (`data-active`) |
| State focus-visible: 2px border-focus-ring | `focus-visible:ring-2 ring-border-focus-ring` |
| State disabled: 50% | `disabled` or `aria-disabled` |
| MenuBadge: 20 tall, padding 2 × 4, radius-md, 3. Label/X Small | `SidebarMenuBadge` |
| MenuSub: 16 in, 1px border-opaque line, padding 2 × 10, gap 4 | `SidebarMenuSub` (`mx-4 mt-1 border-l px-2.5 py-0.5 gap-1`) |
| MenuSubButton md · sm: 28 tall, padding 6 × 8, Label/Small · Label/X Small | `SidebarMenuSubButton` `size="md"` / `"sm"` |
| GroupLabel: 32 tall, padding 8, content-secondary, 3. Label/X Small | `SidebarGroupLabel` |
| Trigger: Button ghost, Small square at 32, radius-lg, panel-left | `SidebarTrigger` |

Below 768px the sidebar opens as a [Sheet](sheet.md) from the trigger (the `use-mobile` hook decides). `SidebarMenuSkeleton` draws loading rows with the Wright Skeleton. Checked against Figma: 494 checks, 0 mismatches.

Notes:

- Figma's focus ring paints border-focus-ring at 50% on top of a token that already carries 50%; code uses the token as it is, as on the other components.
- Figma's Small square button is 32 here, but the code Button's `icon-sm` is 36, and the tokens package has no `button-height-xs-sm` (32) yet, so the trigger sets `size-8` (Wright gap).
- In a floating or inset sidebar the panel sits 8 in from the window edge, so it is 16 narrower than `--sidebar-width` (shadcn's layout). Set `--sidebar-width` to 17rem on `SidebarProvider` for Figma's 256 panel.
