import type { Meta, StoryObj } from "@storybook/react-vite"

import { Checkpoint } from "../../../registry/ai/checkpoint/checkpoint"
import { figmaUrl } from "./grid"

const meta = {
  title: "AI elements/Checkpoint",
  component: Checkpoint,
  parameters: {
    design: { type: "figma", url: figmaUrl("2712:2411") },
    docs: {
      description: {
        component: `The Checkpoint from the Figma kit (Checkpoint page, 2712:2411): a point in a chat to go back to. Install with \`npx shadcn add kaungu/Wright/checkpoint\`. [Open in Figma](${figmaUrl("2712:2411")})`,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-md max-w-full">
        <Story />
      </div>
    ),
  ],
  args: { label: "Button renamed", onRestore: () => {} },
  argTypes: {
    label: { control: "text" },
  },
} satisfies Meta<typeof Checkpoint>

export default meta
type Story = StoryObj<typeof meta>

/** Figma State past: there is something after it, so it can be restored. */
export const Playground: Story = {}

/** Figma State current: nothing to go back to. */
export const Current: Story = { args: { onRestore: undefined } }
