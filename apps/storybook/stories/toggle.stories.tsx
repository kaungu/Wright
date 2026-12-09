import type { Meta, StoryObj } from "@storybook/react-vite"
import { BookmarkIcon } from "lucide-react"

import { Toggle } from "../../../registry/base/toggle/toggle"
import { Grid, figmaUrl } from "./grid"

const variants = ["default", "outline"] as const
const sizes = ["sm", "default", "lg"] as const
const states = ["Off", "Hover", "On", "Focus", "Disabled"] as const
const pseudo = {
  hover: '[data-force="hover"] [data-slot="toggle"]',
  focusVisible: '[data-force="focus"] [data-slot="toggle"]',
}
const rows = variants.flatMap((variant) => sizes.map((size) => `${variant} · ${size}` as const))

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  parameters: {
    design: { type: "figma", url: figmaUrl("2203:1440") },
    docs: {
      description: {
        component: `shadcn's Toggle (Base UI) in Wright's look (Toggles page, set 2203:1440): a two-state button, background-tertiary when pressed, in default and outline variants and three sizes. Install with \`npx shadcn add kaungu/Wright/toggle\`. [Open in Figma](${figmaUrl("2203:1440")})`,
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: variants },
    size: { control: "inline-radio", options: sizes },
  },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

/** One toggle with an icon and a label. */
export const Playground: Story = {
  args: { variant: "default", size: "default", defaultPressed: false, disabled: false },
  render: (args) => (
    <Toggle {...args} aria-label="Bookmark">
      <BookmarkIcon />
      Bookmark
    </Toggle>
  ),
}

/** Variant and size down the side, states across. Hover and focus are forced with the pseudo-states addon. */
export const States: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Variant · Size"
      rows={rows}
      columnLabel="State"
      columns={states}
      force={(state) => (state === "Hover" ? "hover" : state === "Focus" ? "focus" : undefined)}
      cell={(row, state) => {
        const [variant, size] = row.split(" · ") as [(typeof variants)[number], (typeof sizes)[number]]
        return (
          <Toggle variant={variant} size={size} defaultPressed={state === "On"} disabled={state === "Disabled"}>
            <BookmarkIcon />
            Bookmark
          </Toggle>
        )
      }}
    />
  ),
}
