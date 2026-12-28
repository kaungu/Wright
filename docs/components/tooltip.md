# Tooltip

The Tooltip from the Figma kit (Tooltips page, `Tooltip.Popup` set `177:20` in the Alpha file): shadcn's Base UI Tooltip with Wright's tokens and text style. It can show a keyboard shortcut after its label, with [Kbd](kbd.md).

```bash
npx shadcn add kaungu/Wright/tooltip kaungu/Wright/kbd
```

Both also install the Wright `theme` and `utils`. The tooltip animates with `tw-animate-css`, which `shadcn init` already adds.

```tsx
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger render={<FancyButton variant="outline" />}>Save</TooltipTrigger>
    <TooltipContent>
      Save changes <Kbd>S</Kbd>
    </TooltipContent>
  </Tooltip>
  <Tooltip>
    <TooltipTrigger render={<FancyButton variant="outline" />}>Print</TooltipTrigger>
    <TooltipContent>
      Print document{" "}
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>
```

This is shadcn's own Tooltip with Kbd example, unchanged. The keys only show the shortcut, so also put `aria-keyshortcuts` (for example `"Meta+P"`) on the control that has it.

## Figma to code

| Figma | Code |
|---|---|
| Side: top, right, bottom, left | `<TooltipContent side="top">` (same names) |
| Text | The children |
| Shortcut on | A `<Kbd>` or `<KbdGroup>` after the text. The tooltip finds it and pulls its right padding in, so there's nothing else to set |
| Kbd slot with a Kbd.Group (⌘ K) | `<KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>` |
| Kbd slot with one Kbd | `<Kbd>S</Kbd>` |
| Kbd Context: tooltip | Automatic: a Kbd inside a tooltip switches to the tooltip colours on its own |

## What Wright changes

The structure, parts, props and `data-slot` names are shadcn's (upstream `shadcn-ui/ui@c666d3c`, vega style). Only classes change:

| Part | shadcn | Wright | Figma |
|---|---|---|---|
| Tooltip text | `text-xs` | `text-label-xs` | 3. Label/X Small (12/16) |
| Kbd text | `font-sans text-xs font-medium` | `font-sans text-label-xs` | 3. Label/X Small (12/16), Host Grotesk |
| Kbd in a tooltip | `bg-background/20 dark:bg-background/10` | `bg-(--kbd-tooltip-background)` | Kbd/tooltip-background (white 20% light, neutral-950 10% dark) |

The popup sits 4px from its trigger: `sideOffset={4}` is `spacing-xs`, the gap Figma builds into Tooltip.Popup as padding on the trigger side (Ryan, 9 Dec 2026). The arrow tip reaches about 1px into the trigger in both. Base UI positions the popup in JavaScript, so the prop takes the token's number rather than a CSS variable.

Everything else already lands on the Figma tokens: `bg-foreground text-background` (Tooltip/background and /content), `rounded-md` (radius-md), `px-3 py-1.5` (spacing-lg, spacing-sm), and with a shortcut `gap-1.5 pr-1.5` (spacing-sm). Kbd is `h-5 min-w-5` (20), `px-1 gap-1` (4), `rounded-sm` (radius-sm).

## Wright addition: `anchor` and `collisionBoundary`

shadcn's `TooltipContent` always points at its own trigger and stays inside the screen. Wright's also takes two of Base UI's own Positioner props, passed through:

- `anchor` points the tooltip at another element.
- `collisionBoundary` is the area the tooltip stays inside.

Use them when many small targets share one tooltip, such as a grid of a thousand emojis, where a tooltip for each would be slow. The [Emoji Picker](emoji-picker.md) does this:

```tsx
<Tooltip open={hovered != null} onOpenChange={(open) => !open && setHovered(null)}>
  <TooltipContent anchor={hovered} collisionBoundary={popup}>{name}</TooltipContent>
</Tooltip>
```

They aren't in shadcn's docs, and a Tooltip installed from shadcn doesn't have them. Keep them when porting an upstream change. A tooltip that doesn't use them works as before.

## How it was checked

The tooltip was rendered in Chrome with the Wright tokens, open, with no shortcut, one key and a combo, in light and dark, and compared with the values read from the Figma nodes. 0 mismatches:

| Check | Figma | Code |
|---|---|---|
| Padding, no shortcut | 6 · 12 · 6 · 12 | 6 · 12 · 6 · 12 |
| Padding, with shortcut | 6 · 6 · 6 · 12 | 6 · 6 · 6 · 12 |
| Label to keys | 6 | 6 |
| Between keys | 4 | 4 |
| Height | 28, or 32 with a shortcut | 28, 32 |
| Key | 20 × 20, padding 4, radius 6 | 20 × 20, padding 4, radius 6 |
| Tooltip fill / text | neutral-950 / white · dark: neutral-50 / neutral-950 | same |
| Key fill / text | white 20% / white · dark: neutral-950 10% / neutral-950 | same |
| Text style | 12/16, weight 500 | 12/16, 500 |

`npx shadcn add` of both items into a fresh project writes the same component code as this folder.

Contrast of the key text on its key: 11.2:1 in light and 15.3:1 in dark (AA needs 4.5:1).

![Tooltips with no shortcut, one key and a combo, light and dark (code, with a stand-in font)](tooltip/code-light-dark.png)

## Not changed here

- **Arrow.** shadcn's arrow is `size-2.5` (10) with `rounded-[2px]`. Figma draws the same 10 × 10 square with 2px corners, also without tokens.
