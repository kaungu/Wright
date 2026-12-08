import type { Meta, StoryObj } from "@storybook/react-vite"

import { Textarea } from "../../../registry/base/textarea/textarea"
import { Grid, figmaUrl } from "./grid"

const contents = ["Placeholder", "Value"] as const
const states = ["Default", "Focus", "Disabled", "Invalid"] as const
const pseudo = { focusVisible: '[data-force="focus"] [data-slot="textarea"]' }

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  parameters: {
    design: { type: "figma", url: figmaUrl("115:43") },
    docs: {
      description: {
        component: `shadcn's Textarea in Wright's Input look (Inputs page, set 115:43): 80px minimum height that grows with its content, Paragraph/Small text, focus and invalid rings from the Wright tokens. Install with \`npx shadcn add kaungu/Wright/textarea\`. [Open in Figma](${figmaUrl("115:43")})`,
      },
    },
  },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  args: { placeholder: "Type your message here.", disabled: false },
  render: (args) => <Textarea className="w-80" {...args} />,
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
        <Textarea
          className="w-80"
          placeholder="Type your message here."
          defaultValue={content === "Value" ? "Loving the new social buttons." : undefined}
          disabled={state === "Disabled"}
          aria-invalid={state === "Invalid" || undefined}
        />
      )}
    />
  ),
}
