# Fancy button

The raised button from the Figma kit, with gradients and bevels (Buttons page, component set `49:182` in the Alpha file), built on Base UI. It was called Button until kit v0.32.0. [Button](button.md) is now the flat one, with the same props.

Wright's own components (Dialog, Alert dialog, Sheet, Toast, Pagination, Data table, Comment, Calendar, Carousel, Sidebar, Input group) use this button inside, as in Figma, and install it for you.

```bash
npx shadcn add kaungu/Wright/fancy-button
```

This also installs the Wright `theme` (tokens and shadows) and `utils` (`cn()` that knows Wright's text styles), and adds the `button-*` CSS utilities to your global CSS.

```tsx
import { FancyButton } from "@/components/ui/fancy-button"

<FancyButton>Save</FancyButton>
<FancyButton variant="brand" size="md">Get started</FancyButton>
<FancyButton variant="outline" size="icon-sm" aria-label="Add"><Plus /></FancyButton>
<div data-brand="green"><FancyButton variant="brand">Confirm</FancyButton></div>
```

## Figma to code

| Figma property | Code |
|---|---|
| Variant: default, brand, secondary, outline, ghost, destructive, link | `variant` (same names) |
| Size: X Small, Small, Medium, Large, Docked | `size="xs"`, `"sm"` (default), `"md"`, `"lg"`, `"docked"` |
| Shape: Rectangle, Pill | `shape="rectangle"` (default), `"pill"` |
| Shape: Square, Circle | `size="icon-xs"` … `"icon-lg"`, plus `shape="pill"` for Circle |
| State: hover, active, focus-visible, disabled | Come from the browser. `disabled` is the prop |
| State: loading | `disabled` plus the Wright [Spinner](spinner.md) before the label. Inside the button the spinner takes the colour and size of the button's icons, as in Figma |
| Icon colour | Built in: `muted-foreground` (content-secondary) on secondary, outline and ghost in every state, and the label's colour on the rest. Give the icon a `text-*` class to change it. Since kit v0.27.2 |
| State: error | `aria-invalid` on the button (for example when its field fails validation): a 3px `border-negative-focus-ring` ring over the rest look |
| Link hover underline | Built in: the label underlines on hover, 4px below the text (`underline-offset-4`) |
| Ghost hover | `--overlay-hover`, see-through (black at 4% in light, white at 6% in dark), so an icon stays visible on a coloured banner. Since kit v0.32.0 |
| Brand colour mode (8. Brand colour) | `data-brand="blue"` (default), `red`, `orange`, `yellow`, `green`, `purple` on the button or any parent. The label is white in every colour. The light on the button's face comes from `--brand-highlight` and `--brand-highlight-end`, so yellow and purple can tint it |

shadcn's own size names still work: `size="default"` is Small and `size="icon"` is Small Square.

## The glow

On default and brand, a soft glow sits in the top left. It is pinned to the corner and keeps its size, so a wide button doesn't stretch it. A faint trail of the same light runs along the rest, and the top left edge catches a little light. Since kit v0.33.3; before that the glow stretched with the width. Secondary still stretches.

| Part | Colour | Size |
|---|---|---|
| Base | `--sheen-primary-end` · `--brand-sheen-end` | the whole button |
| Trail | `--sheen-primary-start` at 60% · `--brand-sheen-start` at 62%, fading out | follows the width |
| Glow | `--sheen-primary-start` · `--brand-sheen-start`, fading out | `--button-glow`: twice the height, or the height on icon buttons |
| Light, bottom right | white at 10% on default · `--brand-highlight` (overlay) on brand, twice on hover | pinned on default, follows the width on brand |
| Edge, top left | white at 42% on default · 60% on brand | 1.5px |

Each size sets `--button-glow`. If you give a button another height, set it to match: `className="h-10 [--button-glow:--spacing(20)]"`.

![Black and brand buttons at four widths, before and after, and the six brand colours](fancy-button/widths-before-after.png)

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

The focus states of default, brand and secondary use their token plus the focus rings, in Figma's order. Since kit v0.17.0 the brand focus rim blur is bound to `bevel-rim-blur` in Figma, so it now comes from `shadow-bevel-brand` too (4px light, 6px dark).

**Written into the button**, because Figma's focus state isn't an effect style:

- **destructive focus:** Figma keeps Skeuo/Destructive without its red glow, then adds the ring. The button copies that list.
- **ghost and link focus:** a 3px ring of `border-focus-ring`, like Figma's outside stroke.
- **error (every variant):** a 3px ring of `border-negative-focus-ring` on top of the rest shadows. Figma draws it as a 3px drop shadow (an outside stroke on ghost and link, which have no fill).

## How it was checked

Every variant and state was rendered in Chrome with the Wright tokens and compared with Figma two ways:

1. **Values:** 635 checks of computed shadows (each layer's offset, blur, spread and colour), label colour, border, hairline, size, radius, text style, opacity and the link underline against the values read from the Figma nodes. 0 mismatches. Dark mode uses the same layers with the dark token values.
2. **Pixels:** each Small Rectangle state against its Figma screenshot. Average difference 0.8 to 3.5 out of 255 per pixel; most of what's left is how Figma and Chrome draw text.

The new glow (kit v0.33.3) was checked the same way on black and blue in light and dark: at three widths at rest, and at 320px hovered and pressed. Average difference on the button's face: 0.5 to 1.2 out of 255. The picture below is older and shows the glow as it was.

![Figma and code side by side](fancy-button/figma-vs-code.png)

Every state in dark mode (code):

![Dark mode](fancy-button/code-dark.png)

Sizes and shapes in light mode (code):

![Sizes and shapes in light mode](fancy-button/code-sizes-light.png)

Brand colours, light and dark (Figma, kit v0.33.3):

![The six brand colours in light and dark](fancy-button/figma-brand-colours.png)
