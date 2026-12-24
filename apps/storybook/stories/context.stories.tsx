import type { Meta, StoryObj } from "@storybook/react-vite"

import { Context, ContextUsage } from "../../../registry/ai/context/context"
import { figmaUrl } from "./grid"

const usage = {
  used: 10660,
  limit: 128000,
  rows: [
    { label: "Input", value: 8420 },
    { label: "Output", value: 1260 },
    { label: "Reasoning", value: 980 },
  ],
}

const meta = {
  title: "AI elements/Context",
  component: Context,
  parameters: {
    design: { type: "figma", url: figmaUrl("2712:2759") },
    docs: {
      description: {
        component: `The Context from the Figma kit (Context page: Context 2712:2759, Context.Usage 2712:2662): how full the model's context is. Hover or focus the button to see what used it. Install with \`npx shadcn add kaungu/Wright/context\`. [Open in Figma](${figmaUrl("2712:2759")})`,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="flex min-h-60 justify-center">
        <Story />
      </div>
    ),
  ],
  args: usage,
} satisfies Meta<typeof Context>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Open: Story = { args: { defaultOpen: true } }

/** The card's content on its own, to show in a settings page or a menu. */
export const Usage: Story = {
  render: (args) => (
    <div className="w-64">
      <ContextUsage used={args.used} limit={args.limit} rows={args.rows} />
    </div>
  ),
}
