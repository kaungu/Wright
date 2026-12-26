# Banner

The flat Banner from the Figma kit (Banners page, component set `2826:2734` in the Alpha file): a strip across the full width of a page or section, for news and status that matter to everyone on it. It stays until people close it or the reason goes away. For the boxed one, see [Fancy banner](fancy-banner.md). For a message about one part of a page, use [Alert](alert.md).

```bash
npx shadcn add kaungu/Wright/banner
```

This also installs the [Fancy button](fancy-button.md), and the Wright `theme` and `utils` if you don't have them yet.

```tsx
import { TriangleAlert, X } from "lucide-react"
import { Banner, BannerContent, BannerDescription, BannerTitle } from "@/components/ui/banner"
import { FancyButton } from "@/components/ui/fancy-button"

<Banner data-intent="warning">
  <TriangleAlert />
  <BannerContent>
    <BannerTitle>Your trial ends in 3 days</BannerTitle>
    <BannerDescription>Add a card to keep your projects online.</BannerDescription>
  </BannerContent>
  <FancyButton variant="link" nativeButton={false} render={<a href="/billing" />}>
    Add a card
  </FancyButton>
  <FancyButton variant="ghost" size="icon-sm" aria-label="Dismiss" onClick={close}>
    <X />
  </FancyButton>
</Banner>
```

Put the parts straight inside the Banner in this order, and leave out the ones you don't need. Closing it is up to your app: stop rendering it.

## Figma to code

| Figma property | Code |
|---|---|
| Variant: solid (default) | `variant="solid"` or no variant: filled with the intent's solid colour. The loudest, for news and problems |
| Variant: subtle | `variant="subtle"`: the intent's tint, with a line below. For status that stays up for a while |
| Variant: outline | `variant="outline"`: elevated background (`bg-card`) and a line below; the title, icon, link and close take the intent colour |
| Variant: white | `variant="white"`: plain text on the page background, no line. The intent colours only the icon |
| Layout: Centered (default), Left | `layout="centered"`, `"left"`. Below 640px (`sm`) both stack like Mobile on their own |
| Layout: Mobile | `layout="mobile"`: always stacked, for a narrow panel on a wide screen |
| Intent (the 5. Intent variable mode): Neutral, Brand, Success, Warning, Danger | `data-intent="neutral"` … `"danger"` on the Banner or any parent. Without one, the Banner is Neutral |
| Title | `<BannerTitle>`: Label/Small |
| Description, Show description | `<BannerDescription>`: Paragraph/Small. The dot before it comes with it, and goes when the banner stacks |
| Icon, Icon swap | Any lucide icon as the Banner's first child, 16px |
| Show action | `<FancyButton variant="link">` inside the Banner. It loses its side padding, is always underlined and takes the banner's colour. Use another `variant` if the banner needs a real button |
| Show close | `<FancyButton variant="ghost" size="icon-sm" aria-label="Dismiss">` with the `X` icon |

| Spacing and shape | Token | Value |
|---|---|---|
| Padding | spacing-xs; spacing-lg on the left when the text is on the left | 4 (`py-1 pr-1`), 12 (`pl-3`) |
| Between the parts | spacing-lg | 12 |
| Height | none | 44 at least (`min-h-11`): a recorded exception in the kit. The 36 buttons plus 4 and 4 make 44 anyway |
| Border | border-width-sm | 1, inside the banner, so it adds no height |

Never recolour a banner with classes: switch the intent.

## Where the code goes further than Figma

The Banners page asks for these in code, because Figma can't show them:

- **Hover on solid:** the close button's hover is the banner's text colour at 10%, so the x stays visible.
- **Focus:** the ring on both buttons is their text colour. The usual blue ring can't be seen on a blue banner.
- **Touch:** on a touch screen the 36 close button takes taps in a 44 area.
- **Phones:** Centered and Left switch to the Mobile layout below 640px.

## Screen readers

The Banner has no role of its own. Add `role="status"` when it appears while someone is on the page, or `role="alert"` for Danger. A banner that is there from the start needs neither. Name the close button ("Dismiss"), and after closing, move focus to the start of the page's content so it isn't lost. Screen readers skip the dot between the title and the description.

## Not in shadcn

shadcn has no banner, so there is no upstream copy to follow. The kit's reference is AlignUI's Banner: its filled, light, lighter and stroke are solid, subtle and outline here, and its close and link are Wright's own button.

## How it was checked

Rendered in Chrome with the Wright tokens and compared with the Figma nodes: the place and size of the icon, text, link and close in every variant and layout (44 tall on one line, 124 stacked at 375 wide), and the colour of every part in all four variants and five intents. They match.
