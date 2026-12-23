import type { Meta, StoryObj } from "@storybook/react-vite"

import { Skeleton } from "../../../registry/wright/skeleton/skeleton"
import { figmaUrl } from "./grid"

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  parameters: {
    design: { type: "figma", url: figmaUrl("2141:1177") },
    docs: {
      description: {
        component: `The Skeleton from the Figma kit (Progress indicators page, Skeleton 2141:1177): shadcn's Skeleton with Figma's Shape as a prop. line is 16 tall with radius-md, block 128 tall with radius-lg, circle 36 and round; all background-tertiary with a pulse. Set the width (or any size) with className. It is hidden from screen readers and stops pulsing under reduced motion. Install with \`npx shadcn add kaungu/Wright/skeleton\`. [Open in Figma](${figmaUrl("2141:1177")})`,
      },
    },
  },
  argTypes: { shape: { control: "inline-radio", options: ["line", "block", "circle"] } },
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

/** Pick a shape. */
export const Playground: Story = {
  args: { shape: "line" },
  render: (args) => <Skeleton {...args} className={args.shape === "circle" ? undefined : "w-80"} />,
}

/** The three Figma shapes at their kit sizes. */
export const Shapes: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Skeleton className="w-40" />
      <Skeleton shape="block" className="w-80" />
      <Skeleton shape="circle" />
    </div>
  ),
}

/** A loading card made from the shapes. */
export const Card: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <div className="flex items-center gap-3">
        <Skeleton shape="circle" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="w-1/2" />
          <Skeleton className="w-3/4" />
        </div>
      </div>
      <Skeleton shape="block" />
    </div>
  ),
}
