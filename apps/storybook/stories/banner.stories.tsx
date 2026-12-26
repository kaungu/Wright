import type { Meta, StoryObj } from "@storybook/react-vite"
import { CircleCheck, Info, OctagonAlert, Sparkles, TriangleAlert, X } from "lucide-react"
import { useState } from "react"

import { Banner, BannerContent, BannerDescription, BannerTitle } from "@/banner/banner"
import { FancyButton } from "@/fancy-button/fancy-button"

import { figmaUrl } from "./grid"

const variants = ["solid", "subtle", "outline", "white"] as const
const layouts = ["centered", "left", "mobile"] as const
const intents = ["neutral", "brand", "success", "warning", "danger"] as const
const icons = { none: null, info: <Info />, sparkles: <Sparkles />, "circle-check": <CircleCheck />, "triangle-alert": <TriangleAlert />, "octagon-alert": <OctagonAlert /> }

const messages = {
  neutral: { icon: <Info />, title: "Planned maintenance", description: "Wright will be offline on Sunday from 2 to 4 AM.", action: "View status" },
  brand: { icon: <Sparkles />, title: "Version 2.0 is here", description: "Shared workspaces, faster search and a new home page.", action: "See what’s new" },
  success: { icon: <CircleCheck />, title: "Everything is back online", description: "Yesterday’s outage is fixed. No data was lost.", action: "Read the report" },
  warning: { icon: <TriangleAlert />, title: "Your trial ends in 3 days", description: "Add a card to keep your projects online.", action: "Add a card" },
  danger: { icon: <OctagonAlert />, title: "Payments are failing", description: "We’re working on it. Your orders are saved.", action: "View status" },
} as const

type MessageProps = {
  variant?: (typeof variants)[number]
  layout?: (typeof layouts)[number]
  intent?: (typeof intents)[number]
}

function Message({ variant, layout, intent = "brand" }: MessageProps) {
  const { icon, title, description, action } = messages[intent]
  return (
    <Banner variant={variant} layout={layout} data-intent={intent}>
      {icon}
      <BannerContent>
        <BannerTitle>{title}</BannerTitle>
        <BannerDescription>{description}</BannerDescription>
      </BannerContent>
      <FancyButton variant="link">{action}</FancyButton>
      <FancyButton variant="ghost" size="icon-sm" aria-label="Dismiss">
        <X />
      </FancyButton>
    </Banner>
  )
}

const caption = "px-4 pt-4 text-label-xs text-muted-foreground"

type PlaygroundArgs = {
  variant: (typeof variants)[number]
  layout: (typeof layouts)[number]
  intent: (typeof intents)[number]
  title: string
  description: string
  showDescription: boolean
  icon: keyof typeof icons
  showAction: boolean
  showClose: boolean
}

const meta = {
  title: "Components/Banner",
  component: Banner,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: figmaUrl("2826:2734") },
    docs: {
      description: {
        component: `The flat Banner from the Figma kit (Banners page, set 2826:2734): a strip across the full width of a page or section, for news and status that matter to everyone on it. Coloured by the Intent (\`data-intent\`). Install with \`npx shadcn add kaungu/Wright/banner\`. [Open in Figma](${figmaUrl("2826:2734")})\n\nUse the **Theme** switch in the toolbar to check light and dark. For the boxed one, see Fancy banner.`,
      },
    },
  },
} satisfies Meta<typeof Banner>

export default meta
type Story = StoryObj<typeof meta>

/** Figma's properties as controls. The link and the close button are Fancy buttons, so leaving one out is Show action or Show close off. */
export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    variant: "solid",
    layout: "centered",
    intent: "brand",
    title: "Version 2.0 is here",
    description: "Shared workspaces, faster search and a new home page.",
    showDescription: true,
    icon: "sparkles",
    showAction: true,
    showClose: true,
  },
  argTypes: {
    variant: { control: "inline-radio", options: variants },
    layout: { control: "inline-radio", options: layouts },
    intent: { control: "select", options: intents },
    icon: { control: "select", options: Object.keys(icons) },
  },
  render: ({ variant, layout, intent, title, description, showDescription, icon, showAction, showClose }) => (
    <Banner variant={variant} layout={layout} data-intent={intent}>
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
    </Banner>
  ),
}

/** Every variant in every intent, like the Color frame on the Figma page. On white, the intent colours only the icon. */
export const Intents: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-col gap-2">
          <p className={caption}>{variant}</p>
          {intents.map((intent) => (
            <Message key={intent} variant={variant} intent={intent} />
          ))}
        </div>
      ))}
    </div>
  ),
}

/** Centered for news, Left for product status, Mobile for phones. Centered and Left stack like Mobile on their own below 640px. */
export const Layouts: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      {layouts.map((layout) => (
        <div key={layout} className="flex flex-col gap-2">
          <p className={caption}>{layout}</p>
          <div className={layout === "mobile" ? "flex w-[375px] flex-col gap-2" : "flex flex-col gap-2"}>
            {variants.map((variant) => (
              <Message key={variant} variant={variant} layout={layout} />
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
}

/** Figma's booleans: without the icon, the description, the link or the close button. The text stays in the middle either way. */
export const Content: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Banner variant="subtle">
        <BannerContent>
          <BannerTitle>Title only, still 44 tall</BannerTitle>
        </BannerContent>
      </Banner>
      <Banner variant="subtle">
        <Info />
        <BannerContent>
          <BannerTitle>No link and no close button</BannerTitle>
          <BannerDescription>For messages people must not miss.</BannerDescription>
        </BannerContent>
      </Banner>
      <Banner variant="subtle">
        <BannerContent>
          <BannerTitle>No icon and no description</BannerTitle>
        </BannerContent>
        <FancyButton variant="link">View status</FancyButton>
        <FancyButton variant="ghost" size="icon-sm" aria-label="Dismiss">
          <X />
        </FancyButton>
      </Banner>
      <Banner variant="subtle" layout="left">
        <Info />
        <BannerContent>
          <BannerTitle>A long message wraps</BannerTitle>
          <BannerDescription>
            Keep it to one line on desktop. When it can’t be, the text wraps, the banner grows with it, and the icon, the
            link and the close button stay in the middle of its height instead of moving to the top of the text.
          </BannerDescription>
        </BannerContent>
        <FancyButton variant="link">View status</FancyButton>
        <FancyButton variant="ghost" size="icon-sm" aria-label="Dismiss">
          <X />
        </FancyButton>
      </Banner>
    </div>
  ),
}

/** The Banner has no states of its own; its two buttons do. The focus ring and, on solid, the hover use the banner's text colour. */
export const ButtonStates: Story = {
  parameters: {
    pseudo: {
      hover: '[data-force="hover"] [data-slot="button"]',
      focusVisible: '[data-force="focus"] [data-slot="button"]',
    },
  },
  render: () => (
    <div className="flex flex-col gap-2">
      {(["hover", "focus"] as const).map((state) => (
        <div key={state} data-force={state} className="flex flex-col gap-2">
          <p className={caption}>{state}</p>
          {variants.map((variant) => (
            <Message key={variant} variant={variant} />
          ))}
        </div>
      ))}
    </div>
  ),
}

/** Closing it: keep the open state in your app. The banner appears while people are on the page, so it has role="status". */
export const Dismiss: Story = {
  render: function Render() {
    const [open, setOpen] = useState(true)
    return (
      <div className="flex flex-col items-start">
        {open && (
          <Banner data-intent="warning" role="status">
            <TriangleAlert />
            <BannerContent>
              <BannerTitle>Your trial ends in 3 days</BannerTitle>
              <BannerDescription>Add a card to keep your projects online.</BannerDescription>
            </BannerContent>
            <FancyButton variant="link" nativeButton={false} render={<a href="#card" />}>
              Add a card
            </FancyButton>
            <FancyButton variant="ghost" size="icon-sm" aria-label="Dismiss" onClick={() => setOpen(false)}>
              <X />
            </FancyButton>
          </Banner>
        )}
        <div className="p-4">
          <FancyButton variant="outline" onClick={() => setOpen(true)} disabled={open}>
            Show the banner
          </FancyButton>
        </div>
      </div>
    )
  },
}
