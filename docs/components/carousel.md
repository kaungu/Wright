# Carousel

The Carousel from the Figma kit (Carousels page in the Alpha file: `Carousel` `2511:2886`, Type Single | Multiple | Vertical, with `Carousel.Item` `2511:2427`, `Carousel.Previous` `2511:2604` and `Carousel.Next` `2511:2686`). It is shadcn's Carousel (Embla, vega style) unchanged apart from lucide icons: its classes already match Figma with Wright's Button. It installs the Wright Button with it.

```bash
npx shadcn add kaungu/Wright/carousel
```

```tsx
<Carousel className="w-full max-w-xs">
  <CarouselContent>
    <CarouselItem>…</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
```

| Figma | Code |
|---|---|
| Previous / Next: 36 outline buttons in a circle, chevron icons | `FancyButton variant="outline" size="icon-sm"` with `rounded-full` (shadcn's vega class) |
| Buttons 12 outside the viewport, centred on it | `-left-12` / `-right-12` (horizontal), `-top-12` / `-bottom-12` and rotated (vertical) |
| Previous disabled on the first slide, Next on the last | `canScrollPrev` / `canScrollNext` from Embla |
| Slides 16 apart | `-ml-4` on the track, `pl-4` on each item (`-mt-4` / `pt-4` vertical) |
| Carousel.Item: 4 padding around a Card | the docs example's `<div className="p-1">` around a Card |
| Type Single: 320 viewport | `className="w-full max-w-xs"` |
| Type Multiple: 368 viewport, three 112 slides | `max-w-92` and `basis-1/3` (shadcn's carousel-size example uses `max-w-sm` and `basis-1/2 lg:basis-1/3`) |
| Type Vertical: 272 viewport, two slides 4 apart | `orientation="vertical"`, `-mt-1 h-69` on the track, `basis-1/2 pt-1` on items |

Arrow keys move between slides, and `setApi` gives the Embla API (for a slide count or autoplay plugins), as in shadcn. There are no dot indicators: shadcn has none, so neither does Wright (Ryan, 15 Dec).

Checked against Figma in Storybook: 0 mismatches.
