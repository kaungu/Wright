import type { Meta, StoryObj } from "@storybook/react-vite"
import { CircleCheck, Megaphone, Rocket, Sparkles, X } from "lucide-react"

import { BannerContent, BannerDescription, BannerTitle } from "@/banner/banner"
import { FancyBanner } from "@/fancy-banner/fancy-banner"
import { FancyButton } from "@/fancy-button/fancy-button"

import { figmaUrl } from "./grid"

const variants = ["default", "brand", "outline"] as const
const layouts = ["centered", "left", "mobile"] as const
const brands = ["blue", "red", "orange", "yellow", "green", "purple"] as const
const intents = ["neutral", "brand", "success", "warning", "danger"] as const
const icons = { none: null, sparkles: <Sparkles />, rocket: <Rocket />, megaphone: <Megaphone />, "circle-check": <CircleCheck /> }

type MessageProps = {
  variant?: (typeof variants)[number]
  layout?: (typeof layouts)[number]
  brand?: (typeof brands)[number]
  intent?: (typeof intents)[number]
  close?: boolean
}

function Message({ variant, layout, brand, intent, close = false }: MessageProps) {
  return (
    <FancyBanner variant={variant} layout={layout} data-brand={brand} data-intent={intent}>
      <Sparkles />
      <BannerContent>
        <BannerTitle>Version 2.0 is here</BannerTitle>
        <BannerDescription>Shared workspaces, faster search and a new home page.</BannerDescription>
      </BannerContent>
      <FancyButton variant="link">See what’s new</FancyButton>
      {close && (
        <FancyButton variant="ghost" size="icon-sm" aria-label="Dismiss">
          <X />
        </FancyButton>
      )}
    </FancyBanner>
  )
}

const caption = "pt-2 text-label-xs text-muted-foreground"
const page = "flex flex-col gap-4 p-2 pb-6"

type PlaygroundArgs = {
  variant: (typeof variants)[number]
  layout: (typeof layouts)[number]
  brand: (typeof brands)[number]
  intent: (typeof intents)[number]
  title: string
  description: string
  showDescription: boolean
  icon: keyof typeof icons
  showAction: boolean
  showClose: boolean
}

const meta = {
  title: "Components/Fancy banner",
  component: FancyBanner,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: figmaUrl("2840:3362") },
    docs: {
      description: {
        component: `The Fancy banner from the Figma kit (Banners page, set 2840:3362): a boxed banner for launches and news on marketing pages, with a thin ring and a soft shadow. It sits 8 from the edges of the page. Install with \`npx shadcn add kaungu/Wright/fancy-banner\`. [Open in Figma](${figmaUrl("2840:3362")})\n\nUse the **Theme** switch in the toolbar to check light and dark. For status such as Success or Danger, use Banner.`,
      },
    },
  },
} satisfies Meta<typeof FancyBanner>

export default meta
type Story = StoryObj<typeof meta>

/** Figma's properties as controls. Brand colours only the brand variant; Intent colours only the icon, on default and outline. */
export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    variant: "default",
    layout: "centered",
    brand: "blue",
    intent: "neutral",
    title: "Version 2.0 is here",
    description: "Shared workspaces, faster search and a new home page.",
    showDescription: true,
    icon: "sparkles",
    showAction: true,
    showClose: false,
  },
  argTypes: {
    variant: { control: "inline-radio", options: variants },
    layout: { control: "inline-radio", options: layouts },
    brand: { control: "select", options: brands },
    intent: { control: "select", options: intents },
    icon: { control: "select", options: Object.keys(icons) },
  },
  render: ({ variant, layout, brand, intent, title, description, showDescription, icon, showAction, showClose }) => (
    <div className={page}>
      <FancyBanner variant={variant} layout={layout} data-brand={brand} data-intent={intent}>
        {icons[icon]}
        <BannerContent>
          <BannerTitle>{title}</BannerTitle>
          {showDescription && <BannerDescription>{description}</BannerDescription>}
        </BannerContent>
        {showAction && <FancyButton variant="link">See what’s new</FancyButton>}
        {showClose && (
          <FancyButton variant="ghost" size="icon-sm" aria-label="Dismiss">
            <X />
          </FancyButton>
        )}
      </FancyBanner>
    </div>
  ),
}

/** Every variant in every layout. Default and brand look the same in light and dark. Centered and Left stack like Mobile on their own below 640px. */
export const Layouts: Story = {
  render: () => (
    <div className={page}>
      {layouts.map((layout) => (
        <div key={layout} className={layout === "mobile" ? "flex w-[375px] flex-col gap-4" : "flex flex-col gap-4"}>
          <p className={caption}>{layout}</p>
          {variants.map((variant) => (
            <Message key={variant} variant={variant} layout={layout} />
          ))}
        </div>
      ))}
    </div>
  ),
}

/** The six brand colours (`data-brand` on the banner), on the brand variant. */
export const BrandColours: Story = {
  render: () => (
    <div className={page}>
      {brands.map((brand) => (
        <Message key={brand} variant="brand" brand={brand} />
      ))}
    </div>
  ),
}

/** The intent (`data-intent` on the banner) colours only the icon, on default and outline. */
export const IconColour: Story = {
  render: () => (
    <div className={page}>
      {(["default", "outline"] as const).map((variant) => (
        <div key={variant} className="flex flex-col gap-4">
          <p className={caption}>{variant}</p>
          {intents.map((intent) => (
            <Message key={intent} variant={variant} intent={intent} />
          ))}
        </div>
      ))}
    </div>
  ),
}

/** With the close button, and its hover and focus. The focus ring is the button's text colour, so it shows on every fill. */
export const CloseButton: Story = {
  parameters: {
    pseudo: {
      hover: '[data-force="hover"] [data-slot="button"]',
      focusVisible: '[data-force="focus"] [data-slot="button"]',
    },
  },
  render: () => (
    <div className={page}>
      {(["default", "hover", "focus"] as const).map((state) => (
        <div key={state} data-force={state} className="flex flex-col gap-4">
          <p className={caption}>{state}</p>
          {variants.map((variant) => (
            <Message key={variant} variant={variant} close />
          ))}
        </div>
      ))}
    </div>
  ),
}
