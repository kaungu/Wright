# Spinner

The Spinner from the Figma kit (Progress indicators page, component `123:4` in the Alpha file): lucide's loader-circle, turning.

```bash
npx shadcn add kaungu/Wright/spinner
```

This also installs the Wright `theme` and `utils` if you don't have them yet.

```tsx
import { Spinner } from "@/components/ui/spinner"
import { FancyButton } from "@/components/ui/fancy-button"

<Spinner />

<FancyButton disabled>
  <Spinner />
  Saving
</FancyButton>
```

## Figma to code

| Figma | Code |
|---|---|
| Spinner on its own: 16px, `content-secondary` | `<Spinner />`: `size-4`, `text-muted-foreground` |
| Inside a Button (State: loading): the colour of the button's icons (`content-secondary` on secondary, outline and ghost, the label's colour on the rest), at the button's icon size (12 in X Small, 16, 20 in Medium, 24 in Large and Docked) | Automatic: the Wright Button sets any `data-slot="spinner"` inside it to its own icon colour and size |
| Stroke 1.33 at 16px (1 at 12, 1.67 at 20, 2 at 24) | lucide's stroke width 2 on its 24px grid, which scales to the same values |
| "Animate in prototypes with a 360° rotation" | `animate-spin` |

It is announced to screen readers as `role="status"` with the label "Loading". Pass your own `aria-label` for a more specific message.

## The Button's loading state

Figma's loading state is the spinner before the label, with the button disabled. In code that is `disabled` plus `<Spinner />` as the first child, as in the example above. Icon-only buttons put the spinner in place of the icon.

## Differences from shadcn

shadcn's Spinner inherits the text colour wherever it sits. Wright's is `muted-foreground` on its own, because Figma's Spinner is `content-secondary`. Inside a Wright Button both behave the same. shadcn's original is kept, untouched, in [`registry/base/spinner`](../../registry/base/spinner/spinner.tsx) for the weekly upstream check.

## How it was checked

Rendered in Chrome with the Wright tokens and compared with Figma:

1. **Values:** size, position in the button, colour, stroke, spin animation and the screen-reader attributes for the spinner on its own (light and dark), in all seven Button variants, and in every button size including the icon-only ones. 0 mismatches.
2. **Pixels:** each variant's Small loading button against its Figma screenshot, with the spin stopped: 0.8 to 2.3 out of 255 average difference. The loading column in [the Button's side-by-side sheet](fancy-button/figma-vs-code.png) shows them.
