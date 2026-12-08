# Alert

The Alert from the Figma kit (Alerts page, component set `99:16` in the Alpha file): a message that belongs to a place on the page and stays visible, with an optional icon, a title and an optional description.

```bash
npx shadcn add kaungu/Wright/alert
```

This also installs the Wright `theme` and `utils` if you don't have them yet.

```tsx
import { TriangleAlert } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

<Alert variant="subtle" data-intent="warning">
  <TriangleAlert />
  <AlertTitle>Your trial ends in 3 days</AlertTitle>
  <AlertDescription>Add a card to keep your projects online.</AlertDescription>
</Alert>
```

## Figma to code

| Figma property | Code |
|---|---|
| Variant: outline (default) | `variant="outline"` or no variant: card background, opaque border, icon and title in the intent colour, description in `muted-foreground` (content-secondary) |
| Variant: subtle | `variant="subtle"`: tinted box, with the intent's background, border and text |
| Intent (the 5. Intent variable mode): Neutral, Brand, Success, Warning, Danger | `data-intent="neutral"` … `"danger"` on the Alert or any parent. Without one, the Alert is Neutral |
| Title | `<AlertTitle>`: Label/Small |
| Description, Show description | `<AlertDescription>`: Paragraph/Small. Leave it out to hide it |
| Icon, Icon swap | Any lucide icon as the Alert's first child, 16px. Leave it out and the text moves to the left edge |

shadcn's `variant="destructive"` still works. It's the outline look with the Danger intent, as Figma's Configuration table maps it.

| Spacing and shape | Token | Value |
|---|---|---|
| Padding | spacing-xl, spacing-lg | 16 × 12 (`px-4 py-3`) |
| Icon to text | spacing-lg | 12 (`gap-x-3`) |
| Title to description | spacing-xxs | 2 (`gap-0.5`) |
| Icon | | 16, 2px down from the top of the title |
| Radius | radius-lg | 10 (`rounded-lg`) |
| Border | border-width-sm | 1 |

Never recolour an alert with classes: switch the intent.

## Screen readers

The Alert renders `role="alert"`, as shadcn's does, so screen readers announce it straight away. That's right for urgent messages such as a failed payment. Figma's Accessibility frame asks for something calmer elsewhere: pass `role="status"` for a success or progress message, and `role={undefined}` for a static banner that is just page content. lucide icons are already `aria-hidden`.

## Differences from shadcn

- **Variants:** shadcn has `default` and `destructive`. Wright has Figma's `outline` (shadcn's default look) and `subtle`, coloured by the intent, and keeps `destructive` as outline + Danger.
- **Type:** Label/Small for the title and Paragraph/Small for the description, instead of `text-sm` and `font-medium`.
- **Icon gap:** 12 (Figma's spacing-lg), where shadcn's vega style uses 10.

shadcn's original is kept, untouched, in [`registry/base/alert`](../../registry/base/alert/alert.tsx) for the weekly upstream check.

## Wright gap: AlertAction

shadcn's Alert has an `AlertAction` part, a slot at the top right for a button (for example a close button). Figma's Alert has no action yet, so Wright keeps the part with shadcn's own placement (10px from the top, 12 from the right, `pr-18` on the alert). Its 10px top isn't on the 4px grid. It stays until the kit designs an action slot.

## How it was checked

Rendered in Chrome with the Wright tokens and compared with Figma:

1. **Values:** for both variants in all five intents, light and dark, plus the default, `destructive` and no-icon cases (26 alerts): size, padding, radius, border, background and border colours, icon size, place, colour and stroke, title and description place, text style and colour. 644 checks, 0 mismatches.
2. **Pixels:** the Neutral outline and subtle alerts against their Figma screenshots: 1.5 and 1.8 out of 255 average difference.
