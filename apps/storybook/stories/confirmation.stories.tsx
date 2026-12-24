import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Confirmation } from "../../../registry/ai/confirmation/confirmation"
import { figmaUrl, Grid } from "./grid"

const statuses = ["requested", "running", "approved", "denied", "failed"] as const

const meta = {
  title: "AI elements/Confirmation",
  component: Confirmation,
  parameters: {
    design: { type: "figma", url: figmaUrl("2712:2588") },
    docs: {
      description: {
        component: `The Confirmation from the Figma kit (Confirmation page, 2712:2588): asks before an agent runs something that can't be undone. Once it's answered it turns into one line. Install with \`npx shadcn add kaungu/Wright/confirmation\`. [Open in Figma](${figmaUrl("2712:2588")})`,
      },
    },
  },
  decorators: [
    (Story, { name }) =>
      name === "States" ? (
        <Story />
      ) : (
        <div className="w-lg max-w-full">
          <Story />
        </div>
      ),
  ],
  args: { status: "requested", action: "rm -rf dist", description: "The command runs in this project." },
  argTypes: {
    status: { control: "inline-radio", options: statuses, description: "Figma Status" },
    action: { control: "text" },
    description: { control: "text" },
    icon: { control: false },
  },
} satisfies Meta<typeof Confirmation>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const States: Story = {
  render: (args) => (
    <Grid
      rowLabel="Status"
      rows={statuses}
      columnLabel=""
      columns={[" "] as const}
      cell={(status) => (
        <div className="w-96">
          <Confirmation {...args} status={status} />
        </div>
      )}
    />
  ),
}

/** Approve or deny it. */
export const Interactive: Story = {
  render: function Render(args) {
    const [status, setStatus] = useState<"requested" | "approved" | "denied">("requested")
    return (
      <Confirmation
        {...args}
        status={status}
        onApprove={() => setStatus("approved")}
        onDeny={() => setStatus("denied")}
      />
    )
  },
}
