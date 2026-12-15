import type { Meta, StoryObj } from "@storybook/react-vite"

import { Card, CardContent } from "../../../registry/base/card/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../../registry/base/carousel/carousel"
import { figmaUrl } from "./grid"

type Type = "Single" | "Multiple" | "Vertical"

const slides = Array.from({ length: 5 }, (_, index) => index + 1)

/** Figma's Carousel types, built like shadcn's docs examples (carousel-demo, carousel-size,
 *  carousel-orientation) with Figma's sizes: a 320 viewport for Single and Vertical, 368 for Multiple
 *  (three 112 slides), and a 272 tall Vertical viewport with slides 4 apart (the track is 276 with -mt-1).
 *  Figma draws each card square (or filling the slide), so the card, not its content, takes the size. */
function Example({ type }: { type: Type }) {
  if (type === "Multiple")
    return (
      <Carousel opts={{ align: "start" }} className="w-full max-w-92">
        <CarouselContent>
          {slides.map((n) => (
            <CarouselItem key={n} className="basis-1/3">
              <div className="p-1">
                <Card className="aspect-square justify-center">
                  <CardContent className="flex items-center justify-center">
                    <span className="text-heading-md">{n}</span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    )
  if (type === "Vertical")
    return (
      <Carousel opts={{ align: "start" }} orientation="vertical" className="my-12 w-full max-w-xs">
        <CarouselContent className="-mt-1 h-69">
          {slides.map((n) => (
            <CarouselItem key={n} className="basis-1/2 pt-1">
              <div className="h-full p-1">
                <Card className="h-full justify-center">
                  <CardContent className="flex items-center justify-center">
                    <span className="text-heading-md">{n}</span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    )
  return (
    <Carousel className="w-full max-w-xs">
      <CarouselContent>
        {slides.map((n) => (
          <CarouselItem key={n}>
            <div className="p-1">
              <Card className="aspect-square justify-center">
                <CardContent className="flex items-center justify-center">
                  <span className="text-heading-xl">{n}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}

const meta = {
  title: "Components/Carousel",
  component: Example,
  parameters: {
    layout: "centered",
    design: { type: "figma", url: figmaUrl("2511:2886") },
    docs: {
      description: {
        component: `shadcn's Carousel (Embla) as is (Carousels page, Carousel 2511:2886): 36 outline icon buttons in a circle, 12 outside the viewport, slides 16 apart. Previous is disabled on the first slide and Next on the last; arrow keys move between slides. No dot indicators (Ryan, 15 Dec). Install with \`npx shadcn add kaungu/Wright/carousel\`. [Open in Figma](${figmaUrl("2511:2886")})`,
      },
    },
  },
  args: { type: "Single" },
  argTypes: {
    type: { control: "inline-radio", options: ["Single", "Multiple", "Vertical"], description: "Figma Type" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** Figma Type Multiple: three slides per view (shadcn's carousel-size example). */
export const Multiple: Story = { args: { type: "Multiple" } }

/** Figma Type Vertical: two slides per view, buttons above and below (carousel-orientation). */
export const Vertical: Story = { args: { type: "Vertical" } }

/** All three types in light and dark. */
export const LightAndDark: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="flex flex-col gap-8">
      {(["light", "dark"] as const).map((mode) => (
        <div key={mode} className={`${mode} flex items-center gap-32 bg-background p-16 text-foreground`}>
          <Example type="Single" />
          <Example type="Multiple" />
          <Example type="Vertical" />
        </div>
      ))}
    </div>
  ),
}
