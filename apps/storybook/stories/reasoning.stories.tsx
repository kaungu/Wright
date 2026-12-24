import type { Meta, StoryObj } from "@storybook/react-vite"

import { Reasoning } from "../../../registry/ai/reasoning/reasoning"
import { figmaUrl, Grid } from "./grid"

const text = `The deploy log has three phases. Install takes 38s and next build takes 52s, both normal for this repo.

Image optimization takes 3m 50s. It reruns on every deploy because its cache key includes the commit hash, so the cache never hits.`

const meta = {
  title: "AI elements/Reasoning",
  component: Reasoning,
  parameters: {
    design: { type: "figma", url: figmaUrl("2711:3976") },
    docs: {
      description: {
        component: `The Reasoning from the Figma kit (Reasoning page, 2711:3976): what the model thought before it answered. It opens by itself while the model thinks and closes when it's done, unless the person opened or closed it. Install with \`npx shadcn add kaungu/Wright/reasoning\`. [Open in Figma](${figmaUrl("2711:3976")})`,
      },
    },
  },
  decorators: [
    (Story, { name }) =>
      name === "States" ? (
        <Story />
      ) : (
        <div className="w-96 max-w-full">
          <Story />
        </div>
      ),
  ],
  args: { status: "done", duration: 5, children: text },
  argTypes: {
    status: { control: "inline-radio", options: ["done", "running"], description: "Figma Status" },
    duration: { control: "number", description: "Seconds, for the line Thought for 5s" },
    children: { control: "text", description: "Figma Text" },
  },
} satisfies Meta<typeof Reasoning>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** Every Status, closed and open, like the Figma page. */
export const States: Story = {
  render: () => (
    <Grid
      rowLabel="Status"
      rows={["done", "running"] as const}
      columnLabel="Open"
      columns={["false", "true"] as const}
      cell={(status, open) => (
        <div className="w-96">
          <Reasoning status={status} duration={5} defaultOpen={open === "true"}>
            {text}
          </Reasoning>
        </div>
      )}
    />
  ),
}

/** Before the first text arrives there is nothing to open, so it is a plain line. */
export const NoTextYet: Story = { args: { status: "running", children: undefined } }
