# Components

- Install Wright components from the Wright registry. Don't copy stock shadcn when a Wright version exists.
- Wright extends shadcn with variants instead of replacing it. Stock props keep working; Wright adds options such as Button `variant="brand"` and raised (Fancy) versions.
- **Wright additions to shadcn components** are marked "Wright addition" in the component file and its docs page: Popover `anchor`, Tooltip `anchor` and `collisionBoundary`, Select `size="xs"`, Separator `label`. shadcn's docs don't mention them, and a component installed from shadcn doesn't have them.
- Primitives are **Base UI**. Never add Radix. One exception, decided by Ryan on 14 Dec 2026: Command uses cmdk (as shadcn's Base UI build does), and cmdk brings a few Radix packages with it. Base UI has no command palette. Don't add Radix anywhere else.
- **Intent sets colour** on Badge, Alert, Avatar status and any component with an Intent or Appearance prop. If no Intent fits, use the closest plain variant and flag it.
- **Product colour comes from the brand colour mode.** The brand Button and its bevel and skeuomorphic styles paint in the current brand colour: blue by default, or red, orange, yellow, green or purple. Set it once for a product: **8. Brand colour** on the top frame in Figma, `data-brand` on a parent in code. Never add colour variants or override brand fills; a new product colour is a new mode. Every brand colour has a white label, yellow included, so never set a dark one.
- **Free content goes in a slot.** Popups, cards and viewports whose content changes per use (Popover.Popup, HoverCard.Popup, ScrollArea viewport) take children, not variants or hidden parts.
- **Flat and Fancy are separate components.** `Button` is flat, and `FancyButton` is the raised one with gradients and bevels. They take the same props, so pick one look for a product and don't mix them side by side. Wright's own components (Dialog, Toast, Pagination …) keep the Fancy button inside. A Fancy version is its own component named "Fancy <component>", never a variant or a className on the flat one.
- **Destructive Button is solid red with white text.** shadcn's is a light red tint; the difference is on purpose, so don't change it back.
- **Chat with an AI uses the AI elements.** Chat, AIMessage, PromptInput, Reasoning, Tool, Sources and the rest are Wright components, so don't rebuild them from Trace or copy shadcn's examples. They take plain props, not an AI SDK's message type. For people talking to people, use Message, Bubble and Marker.
- **Use Wright's button inside other components.** Never build a new button part for a close, an action or a link.
- **One banner at a time.** `Banner` is for status and news across the whole page, and its colour comes from Intent. `FancyBanner` is for launches on marketing pages, and its colour comes from the brand colour mode. For a message about one part of the page, use Alert. The link and the close button in a banner are Fancy buttons (`variant="link"`, and `variant="ghost"` with `size="icon-sm"`).
- **Icon-only tabs always carry their name:** `aria-label` for screen readers and a Tooltip with the same words. Use up to nine in a row, and labels when there's room.
- Primary buttons have no drop shadow.
- Composite components (NavigationMenu, Menubar, Pagination) expose their items, so labels and states are edited from props, not by reaching into internals.
- Before extending an existing implementation, check it for inconsistencies with Wright and fix or flag them first.
