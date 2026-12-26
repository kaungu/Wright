# Fancy banner

The boxed banner from the Figma kit (Banners page, component set `2840:3362` in the Alpha file), for launches and news on marketing pages: flat colour, a thin ring and a soft shadow. For status such as Success, Warning or Danger, use the flat [Banner](banner.md).

```bash
npx shadcn add kaungu/Wright/fancy-banner
```

This also installs [Banner](banner.md), whose parts it uses, and the [Fancy button](fancy-button.md).

```tsx
import { Sparkles } from "lucide-react"
import { BannerContent, BannerDescription, BannerTitle } from "@/components/ui/banner"
import { FancyBanner } from "@/components/ui/fancy-banner"
import { FancyButton } from "@/components/ui/fancy-button"

<div className="px-2 pt-2">
  <FancyBanner variant="brand" data-brand="green">
    <Sparkles />
    <BannerContent>
      <BannerTitle>Version 2.0 is here</BannerTitle>
      <BannerDescription>Shared workspaces, faster search and a new home page.</BannerDescription>
    </BannerContent>
    <FancyButton variant="link" nativeButton={false} render={<a href="/changelog" />}>
      See what’s new
    </FancyButton>
  </FancyBanner>
</div>
```

Leave 8 between it and the edges of the page (`px-2 pt-2` around it), and don't clip the element around it, so the shadow shows.

## Figma to code

| Figma property | Code |
|---|---|
| Variant: default | `variant="default"` or no variant: charcoal in light and dark |
| Variant: brand | `variant="brand"`: the middle of the brand button's gradient, so it looks almost flat, with white text |
| Variant: outline | `variant="outline"`: a white box in light, a dark one in dark |
| Brand colour (8. Brand colour mode) | `data-brand="blue"` (default), `red`, `orange`, `yellow`, `green`, `purple` on the Fancy banner. Only `brand` uses it |
| Intent (5. Intent mode) | `data-intent` on the Fancy banner. It colours only the icon, on `default` and `outline`; on `brand` the icon stays white |
| Layout, Title, Description, Icon, Show action | The same as [Banner](banner.md#figma-to-code) |
| Show close (off to start with) | Add the same close button as in Banner |

| Shape | Token | Value |
|---|---|---|
| Radius | radius-lg | 10 (`rounded-lg`) |
| Ring | border-width-sm, black at 10% (`input` on outline) | 1, inside the banner |
| Shadow | Fancy/Raised | `shadow-fancy-raised` |

**Set `data-brand` and `data-intent` on the Fancy banner itself.** `default` and `brand` are always in dark mode, so they carry the `dark` class, and that starts the colours again from blue and Neutral. A brand colour or an intent set higher up the page doesn't reach them.

Its hover, focus, touch area and phone layout work [as in Banner](banner.md#where-the-code-goes-further-than-figma), and so do the [roles](banner.md#screen-readers).

## Known gap

White text on the yellow brand banner is 3.2:1, below the 4.5:1 that WCAG AA asks for. The other five colours pass. It's the same in Figma.

## How it was checked

Rendered in Chrome with the Wright tokens and compared with the Figma nodes: the place and size of every part in the three variants and layouts, the colour of every part, and the brand gradient from top to bottom against the Figma screenshot.
