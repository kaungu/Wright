import type { Meta, StoryObj } from "@storybook/react-vite"

import { Slider } from "../../../registry/base/slider/slider"
import { Grid, figmaUrl } from "./grid"

const values = ["0", "50", "100", "Range"] as const
const states = ["Default", "Hover", "Focus", "Disabled"] as const
const pseudo = {
  hover: '[data-force="hover"] [data-slot="slider-thumb"]',
  focusVisible: '[data-force="focus"] [data-slot="slider-thumb"]',
}

const meta = {
  title: "Components/Slider",
  component: Slider,
  parameters: {
    design: { type: "figma", url: figmaUrl("133:312") },
    docs: {
      description: {
        component: `shadcn's Slider (Base UI) in Wright's look (Sliders page, set 133:312): a 6px background-tertiary track, an inverse-primary range and a 16px thumb that gains the 4px border-focus-ring on hover and keyboard focus. Takes 16px in layout, as in Figma. Install with \`npx shadcn add kaungu/Wright/slider\`. [Open in Figma](${figmaUrl("133:312")})`,
      },
    },
  },
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

/** One slider. Drag it, or tab to the thumb and use the arrow keys. */
export const Playground: Story = {
  args: { defaultValue: [50], max: 100, step: 1, disabled: false },
  render: (args) => (
    <div className="w-64">
      <Slider {...args} />
    </div>
  ),
}

/** Values down the side, states across, like the Figma grid. Hover and focus are forced with the pseudo-states addon. */
export const States: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Value"
      rows={values}
      columnLabel="State"
      columns={states}
      force={(state) => (state === "Hover" ? "hover" : state === "Focus" ? "focus" : undefined)}
      cell={(value, state) => (
        <div className="w-48">
          <Slider
            defaultValue={value === "Range" ? [25, 75] : [Number(value)]}
            disabled={state === "Disabled"}
          />
        </div>
      )}
    />
  ),
}
