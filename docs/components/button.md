# Button

The Button from the Figma kit (Buttons page, component set `49:182` in the Alpha file), built on Base UI.

```bash
npx shadcn add kaungu/Wright/button
```

This also installs the Wright `theme` (tokens and shadows) and `utils` (`cn()` that knows Wright's text styles), and adds the `button-*` CSS utilities to your global CSS.

```tsx
import { Button } from "@/components/ui/button"

<Button>Save</Button>
<Button variant="brand" size="md">Get started</Button>
<Button variant="outline" size="icon-sm" aria-label="Add"><Plus /></Button>
<div data-brand="green"><Button variant="brand">Confirm</Button></div>
```

## Figma to code

| Figma property | Code |
|---|---|
| Variant: default, brand, secondary, outline, ghost, destructive, link | `variant` (same names) |
| Size: X Small, Small, Medium, Large, Docked | `size="xs"`, `"sm"` (default), `"md"`, `"lg"`, `"docked"` |
| Shape: Rectangle, Pill | `shape="rectangle"` (default), `"pill"` |
| Shape: Square, Circle | `size="icon-xs"` … `"icon-lg"`, plus `shape="pill"` for Circle |
| State: hover, active, focus-visible, disabled | Come from the browser. `disabled` is the prop |
| State: loading | Put a spinner before the label and set `disabled`, as Figma does |
| Brand colour mode (8. Brand colour) | `data-brand="blue"` (default), `red`, `orange`, `yellow`, `green`, `purple` on the button or any parent |

shadcn's own size names still work: `size="default"` is Small and `size="icon"` is Small Square.

## Where the shadows come from

A shadow comes from a token only where the token matches Figma exactly. Where it doesn't, the button has the shadow written in.

**From tokens** (`shadow-bevel-*` and `shadow-skeuo-*`, exported from the Figma effect styles):

| Variant | Rest | Hover | Pressed |
|---|---|---|---|
| default | `bevel-primary` | `bevel-primary` | `bevel-primary-pressed` |
| brand | `bevel-brand` | `skeuo-brand` | `bevel-brand-pressed` |
| secondary | `bevel-secondary` | `bevel-secondary-hover` | `bevel-secondary-pressed` |
| outline | `bevel-outline` | `bevel-outline` | `bevel-outline-pressed` |
| destructive | `skeuo-destructive` | `skeuo-destructive` | `skeuo-destructive-pressed` |

The focus states of default and secondary use their token plus the focus rings, in Figma's order.

**Written into the button**, because Figma's focus state isn't an effect style:

- **brand focus:** Figma draws the rim with a fixed 4px blur instead of the `bevel-rim-blur` token (6px in dark). The button copies Figma.
- **destructive focus:** Figma keeps Skeuo/Destructive without its red glow, then adds the ring. The button copies that list.
- **ghost and link focus:** a 3px ring of `border-focus-ring`, like Figma's outside stroke.

## How it was checked

Every variant and state was rendered in Chrome with the Wright tokens and compared with Figma two ways:

1. **Values:** 532 checks of computed shadows (each layer's offset, blur, spread and colour), label colour, border, hairline, size, radius, text style and opacity against the values read from the Figma nodes. 0 mismatches. Dark mode uses the same layers with the dark token values.
2. **Pixels:** each Small Rectangle state against its Figma screenshot. Average difference 0.8 to 3.5 out of 255 per pixel; most of what's left is how Figma and Chrome draw text.

![Figma and code side by side](button/figma-vs-code.png)

Dark mode, sizes, shapes and brand colours (code):

![Dark mode](button/code-dark.png)

![Sizes, shapes and brand colours in light mode](button/code-sizes-light.png)
