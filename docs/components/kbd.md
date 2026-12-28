# Kbd

The Kbd from the Figma kit (Kbd page, `Kbd` set `2164:1619` and `Kbd.Group` `2167:1451` in the Alpha file): shadcn's Base UI Kbd and KbdGroup with Wright's tokens and text style.

```bash
npx shadcn add kaungu/Wright/kbd
```

```tsx
import { Kbd, KbdGroup } from "@/components/ui/kbd"

<Kbd>⌘</Kbd>
<KbdGroup>
  <Kbd>Ctrl</Kbd>
  <Kbd>B</Kbd>
</KbdGroup>
```

Inside a [Tooltip](tooltip.md) a Kbd takes the tooltip colours on its own (Figma's Context: tooltip).

## Figma to code

| Figma | Code |
|---|---|
| Kbd, Key | `<Kbd>⌘</Kbd>` |
| Show icon, Icon | An icon inside the Kbd (`<Kbd><ArrowUp /></Kbd>`); it gets `size-3` (12) |
| Context: default | A Kbd anywhere else |
| Context: tooltip | Automatic inside `TooltipContent` |
| Kbd.Group, Key 1 to 4 | `<KbdGroup>` with one `<Kbd>` per key |
| Kbd.Group, Show plus | A `<span>+</span>` between the keys. It's content-primary, so don't use it in a tooltip |

## Values

| | Figma | Code |
|---|---|---|
| Size | 20 high, at least 20 wide | `h-5 min-w-5` |
| Padding, gap | 4, 4 | `px-1 gap-1` |
| Radius | radius-sm | `rounded-sm` |
| Fill, text | background-tertiary, content-secondary | `bg-muted text-muted-foreground` |
| Text style | 3. Label/X Small (Host Grotesk) | `font-sans text-label-xs` |
| In a tooltip | Kbd/tooltip-background, Tooltip/content | `bg-(--kbd-tooltip-background) text-background` |
| Group gap | 4 | `gap-1` |

`font-sans` stays because a `<kbd>` element is monospace by default; in Wright `font-sans` is Host Grotesk. How it was checked, and what changed from shadcn: see [Tooltip](tooltip.md).
