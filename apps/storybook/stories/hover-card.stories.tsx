import type { Meta, StoryObj } from "@storybook/react-vite"

import { FancyButton } from "@/fancy-button/fancy-button"

import { HoverCard, HoverCardContent, HoverCardTrigger } from "../../../registry/base/hover-card/hover-card"
import { figmaUrl } from "./grid"

function Example({ open }: { open?: boolean }) {
  return (
    <HoverCard open={open}>
      <HoverCardTrigger render={<FancyButton variant="link" />}>@wright</HoverCardTrigger>
      <HoverCardContent>
        <div className="flex flex-col gap-1">
          <p className="text-label-sm text-foreground">Wright</p>
          <p>The right design system: shadcn components on Base UI, matched to the Figma kit.</p>
          <p className="text-paragraph-xs text-muted-foreground">Joined December 2026</p>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}

const meta = {
  title: "Components/Hover card",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2214:1724") },
    docs: {
      description: {
        component: `The Hover card from the Figma kit (Hover cards page, HoverCard.Popup 2214:1724): shadcn's Base UI Preview Card with Wright tokens. 256 wide, padding 16, radius-lg, Shadow/MD, 4. Paragraph/Small. What goes inside is free (a slot in Figma). Install with \`npx shadcn add kaungu/Wright/hover-card\`. [Open in Figma](${figmaUrl("2214:1724")})\n\nCards open in a layer above the page, so check them with the Theme switch on **Light** or **Dark**.`,
      },
    },
  },
  argTypes: { open: { control: "boolean", description: "Keep it open. Off: hover the link" } },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Hover the link, or keep it open with the `open` control. */
export const Playground: Story = {
  args: { open: false },
  render: (args) => (
    <div className="flex min-h-64 items-start justify-center pt-8">
      <Example open={args.open || undefined} />
    </div>
  ),
}

/** Open. */
export const Open: Story = {
  render: () => (
    <div className="flex min-h-64 items-start justify-center pt-8">
      <Example open />
    </div>
  ),
}
