import type { Meta, StoryObj } from "@storybook/react-vite"

import { Input } from "../../../registry/base/input/input"
import { Grid, figmaUrl } from "./grid"

const contents = ["Placeholder", "Value"] as const
const states = ["Default", "Focus", "Disabled", "Invalid"] as const
const pseudo = { focusVisible: '[data-force="focus"] [data-slot="input"]' }

const meta = {
  title: "Components/Input",
  component: Input,
  parameters: {
    design: { type: "figma", url: figmaUrl("115:30") },
    docs: {
      description: {
        component: `shadcn's Input (Base UI) in Wright's look (Inputs page, set 115:30): control-height tall, radius-lg, background-primary with the Skeuo inset, Paragraph/Small text, focus and invalid rings from the Wright tokens. For icons or text inside the box, use Input Group. Install with \`npx shadcn add kaungu/Wright/input\`. [Open in Figma](${figmaUrl("115:30")})`,
      },
    },
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  args: { placeholder: "Email", disabled: false, "aria-invalid": false },
  render: (args) => <Input className="w-80" {...args} />,
}

/** Placeholder and value in every state, like the Figma grid. Focus is forced with the pseudo-states addon. */
export const States: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Content"
      rows={contents}
      columnLabel="State"
      columns={states}
      force={(state) => (state === "Focus" ? "focus" : undefined)}
      cell={(content, state) => (
        <Input
          className="w-80"
          placeholder="Email"
          defaultValue={content === "Value" ? "you@example.com" : undefined}
          disabled={state === "Disabled"}
          aria-invalid={state === "Invalid" || undefined}
        />
      )}
    />
  ),
}

/** The control-height variable follows data-control-size, like the Button. */
export const Sizes: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-3">
      {(["x-small", "small", "medium", "large"] as const).map((size) => (
        <div key={size} data-control-size={size}>
          <Input placeholder={`data-control-size="${size}"`} />
        </div>
      ))}
    </div>
  ),
}
