import type { Meta, StoryObj } from "@storybook/react-vite"
import { CircleCheckIcon, InboxIcon, SparklesIcon } from "lucide-react"

import { FeaturedIcon } from "../../../registry/wright/featured-icon/featured-icon"
import { Grid, figmaUrl } from "./grid"

const intents = ["brand", "neutral"] as const
const variants = ["outline", "subtle", "solid"] as const
const sizes = ["xs", "sm", "md", "lg"] as const
const rows = intents.flatMap((intent) => variants.map((variant) => `${intent} · ${variant}` as const))
const sizeName: Record<string, string> = { xs: "X Small · xs", sm: "Small · sm", md: "Medium · md", lg: "Large · lg" }

const meta = {
  title: "Components/Featured icon",
  component: FeaturedIcon,
  parameters: {
    design: { type: "figma", url: figmaUrl("336:220") },
    docs: {
      description: {
        component: `The Wright Featured icon (Featured icons page, set 336:220): a glyph on a tile for empty states, feature lists and notifications. **variant** outline, subtle or solid (the skeuomorphic sheen with a hairline and bevel), **size** xs to lg (28 to 56, the Button scale), and Brand or Neutral through \`data-intent\`. Brand follows the Brand switch in the toolbar. Decorative, so it is aria-hidden: say what it means in the text beside it. Install with \`npx shadcn add kaungu/Wright/featured-icon\`. [Open in Figma](${figmaUrl("336:220")})`,
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: variants },
    size: { control: "inline-radio", options: sizes },
  },
} satisfies Meta<typeof FeaturedIcon>

export default meta
type Story = StoryObj<typeof meta>

/** One featured icon, Brand. Change variant and size in the controls. */
export const Playground: Story = {
  args: { variant: "solid", size: "md" },
  render: (args) => (
    <FeaturedIcon data-intent="brand" {...args}>
      <SparklesIcon />
    </FeaturedIcon>
  ),
}

/** Every colour and variant down the side, sizes across, like the Figma grid. */
export const Variants: Story = {
  render: () => (
    <Grid
      rowLabel="Color · Variant"
      rows={rows}
      columnLabel="Size"
      columns={sizes}
      name={(value) => sizeName[value] ?? value}
      cell={(row, size) => {
        const [intent, variant] = row.split(" · ") as [(typeof intents)[number], (typeof variants)[number]]
        return (
          <FeaturedIcon data-intent={intent} variant={variant} size={size}>
            <CircleCheckIcon />
          </FeaturedIcon>
        )
      }}
    />
  ),
}

/** In use: an empty state with a solid neutral tile. */
export const EmptyState: Story = {
  render: () => (
    <div className="flex w-80 flex-col items-center gap-4 text-center">
      <FeaturedIcon data-intent="neutral" variant="solid" size="lg">
        <InboxIcon />
      </FeaturedIcon>
      <div className="flex flex-col gap-1">
        <p className="text-label-md-strong text-foreground">No notifications yet</p>
        <p className="text-paragraph-sm text-muted-foreground">When something needs your attention, it shows up here.</p>
      </div>
    </div>
  ),
}
