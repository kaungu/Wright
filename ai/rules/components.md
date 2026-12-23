# Components

- Install Wright components from the Wright registry. Don't copy stock shadcn when a Wright version exists.
- Wright extends shadcn with variants instead of replacing it. Stock props keep working; Wright adds options such as Button `variant="brand"` and skeuomorphic or flat styles.
- **Wright additions to shadcn components** are marked "Wright addition" in the component file and its docs page: Popover `anchor`, Select `size="xs"`, Separator `label`. shadcn's docs don't mention them, and a component installed from shadcn doesn't have them.
- Primitives are **Base UI**. Never add Radix. One exception, decided by Ryan on 14 Dec 2026: Command uses cmdk (as shadcn's Base UI build does), and cmdk brings a few Radix packages with it. Base UI has no command palette. Don't add Radix anywhere else.
- **Intent sets colour** on Badge, Alert, Avatar status and any component with an Intent or Appearance prop. If no Intent fits, use the closest plain variant and flag it.
- **Product colour comes from the brand colour mode.** The brand Button and its bevel and skeuomorphic styles paint in the current brand colour: blue by default, or red, orange, yellow, green or purple. Set it once for a product: **8. Brand colour** on the top frame in Figma, `data-brand` on a parent in code. Never add colour variants or override brand fills; a new product colour is a new mode. Every brand colour has a white label, yellow included, so never set a dark one.
- **Free content goes in a slot.** Popups, cards and viewports whose content changes per use (Popover.Popup, HoverCard.Popup, ScrollArea viewport) take children, not variants or hidden parts.
- Primary buttons have no drop shadow.
- Composite components (NavigationMenu, Menubar, Pagination) expose their items, so labels and states are edited from props, not by reaching into internals.
- Before extending an existing implementation, check it for inconsistencies with Wright and fix or flag them first.
