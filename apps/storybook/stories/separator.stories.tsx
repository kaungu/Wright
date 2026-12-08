import type { Meta, StoryObj } from "@storybook/react-vite"

import { Separator } from "../../../registry/base/separator/separator"
import { figmaUrl } from "./grid"

const meta = {
  title: "Components/Separator",
  component: Separator,
  parameters: {
    design: { type: "figma", url: figmaUrl("2156:1792") },
    docs: {
      description: {
        component: `shadcn's Separator, unchanged (Separators page, set 2156:1792): a 1px line in border-opaque. Install with \`npx shadcn add kaungu/Wright/separator\`. [Open in Figma](${figmaUrl("2156:1792")})`,
      },
    },
  },
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

/** Figma's Orientation as a control. */
export const Playground: Story = {
  args: { orientation: "horizontal" },
  argTypes: { orientation: { control: "inline-radio", options: ["horizontal", "vertical"] } },
  render: (args) => (
    <div className="flex h-20 w-80 items-center justify-center">
      <Separator {...args} />
    </div>
  ),
}

/** Both orientations in context. */
export const Orientations: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-4 text-paragraph-sm">
      <div>
        <p className="text-label-sm">Wright</p>
        <p className="text-muted-foreground">The right design system.</p>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-4">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Components</span>
        <Separator orientation="vertical" />
        <span>Tokens</span>
      </div>
    </div>
  ),
}
