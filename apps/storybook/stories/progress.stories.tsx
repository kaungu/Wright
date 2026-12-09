import type { Meta, StoryObj } from "@storybook/react-vite"

import { Progress, ProgressLabel, ProgressValue } from "../../../registry/base/progress/progress"
import { figmaUrl } from "./grid"

const values = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]

const meta = {
  title: "Components/Progress",
  component: Progress,
  parameters: {
    design: { type: "figma", url: figmaUrl("126:169") },
    docs: {
      description: {
        component: `The Progress bar from the Figma kit (Progress indicators page, Progress 126:169): shadcn's Base UI Progress with an 8px Progress/track bar and a rounded background-inverse-primary indicator. Add ProgressLabel and ProgressValue for a label row (not drawn in Figma). Install with \`npx shadcn add kaungu/Wright/progress\`. [Open in Figma](${figmaUrl("126:169")})`,
      },
    },
  },
  argTypes: { value: { control: { type: "range", min: 0, max: 100, step: 1 } } },
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

/** Drag the `value` control. */
export const Playground: Story = {
  args: { value: 60 },
  render: (args) => <Progress {...args} className="w-80" />,
}

/** Every Figma value, 0 to 100. */
export const Values: Story = {
  args: { value: 0 },
  render: () => (
    <div className="flex flex-col gap-4">
      {values.map((v) => (
        <div key={v} className="flex items-center gap-4">
          <span className="w-10 text-label-xs text-muted-foreground">{v}</span>
          <Progress value={v} className="w-80" />
        </div>
      ))}
    </div>
  ),
}

/** With a label and value. */
export const WithLabel: Story = {
  args: { value: 56 },
  render: () => (
    <Progress value={56} className="w-80">
      <ProgressLabel>Uploading</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
}
