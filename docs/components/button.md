# Button

The standard button from the Figma kit (Buttons page, component set `2863:8792` in the Alpha file): flat, based on shadcn's Button, built on Base UI. For the raised look with gradients and bevels, use [Fancy button](fancy-button.md). Both take the same props.

```bash
npx shadcn add kaungu/Wright/button
```

This also installs the Wright `theme` and `utils`.

```tsx
import { Button } from "@/components/ui/button"

<Button>Save</Button>
<Button variant="brand" size="md">Get started</Button>
<Button variant="outline" size="icon-sm" aria-label="Add"><Plus /></Button>
<div data-brand="green"><Button variant="brand">Confirm</Button></div>
```

## Upgrading from the raised Button

Until 25 December 2026, `kaungu/Wright/button` was the raised button. Nothing changes in a project until you add or update a component. When you do:

- **Keep the raised look.** Add the Fancy button, then point your imports at it. The props are the same, so nothing else changes. `--overwrite` also updates `lib/utils.ts`, so if you have changed that file, leave the flag out and answer the question the command asks:

  ```bash
  npx shadcn add kaungu/Wright/fancy-button --overwrite
  ```

  ```tsx
  // before
  import { Button } from "@/components/ui/button"
  // after
  import { FancyButton as Button } from "@/components/ui/fancy-button"
  ```

  `buttonVariants` is `fancyButtonVariants` there.

- **Move to the flat look.** Update the Button with `npx shadcn add kaungu/Wright/button --overwrite`. This also adds the new tokens it needs, `--brand-solid` and `--overlay-hover-solid`. If your tokens come from npm, update `@wright-ui/tokens` to 0.4.0 as well.

Wright components that have a button inside (Dialog, Toast, Pagination and so on) install the Fancy button themselves and look the same as before.

## Figma to code

| Figma property | Code |
|---|---|
| Variant: neutral | `variant="default"`, shadcn's name for it |
| Variant: brand, secondary, outline, ghost, destructive, link | `variant` (same names) |
| Size: X Small, Small, Medium, Large, Docked | `size="xs"`, `"sm"` (default), `"md"`, `"lg"`, `"docked"` |
| Shape: Rectangle, Pill | `shape="rectangle"` (default), `"pill"` |
| Shape: Square, Circle | `size="icon-xs"` … `"icon-lg"`, plus `shape="pill"` for Circle |
| State: hover, active, focus-visible, disabled | Come from the browser. `disabled` is the prop |
| State: loading | `disabled` plus the Wright [Spinner](spinner.md) before the label |
| Icon colour | Built in: `muted-foreground` (content-secondary) on secondary, outline and ghost in every state, and the label's colour on the rest. Give the icon a `text-*` class to change it |
| State: error | `aria-invalid` on the button: a 3px `border-negative-focus-ring` ring |
| Brand colour mode (8. Brand colour) | `data-brand` on the button or any parent. The label is white in every colour |
| Intent mode (5. Intent) | Default and secondary are pinned to Neutral and destructive to Danger, so a parent's Intent doesn't recolour them. Set `data-intent` on the button itself for another one |

shadcn's own size names still work: `size="default"` is Small and `size="icon"` is Small Square.

## Colours

| Variant | Fill | Hover and pressed | Label |
|---|---|---|---|
| default | `intent-solid` (Neutral) | `--overlay-hover-solid` on top: white 12% in light, black 12% in dark | `intent-solid-foreground` |
| brand | `--brand-solid` | black 12% on top | `--brand-content` |
| secondary | `intent-subtle` (Neutral) | `--overlay-hover` on top: black 4% in light, white 6% in dark | `foreground` |
| outline | `background`, 1px `input` border | `--overlay-hover` on top | `foreground` |
| ghost | none | `--overlay-hover` | `foreground` |
| destructive | `intent-solid` (Danger) | black 12% on top | `intent-solid-foreground` |
| link | none | underline, 4px below the text | `foreground` |

Focus is Figma's ring: 3px of `border-focus-ring` outside a 2px gap on the filled variants, and straight against the edge on outline, ghost and link. Destructive uses the red ring.

**Different from shadcn on purpose:** destructive is solid red with white text (4.8:1). shadcn's current style is a light red tint with red text, which was too light.

White on the brand fill is at least 4.7:1 in all six colours, which is why orange, yellow and green are darker here than on the Fancy button.
