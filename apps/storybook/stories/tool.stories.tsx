import type { ComponentProps } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { DatabaseIcon } from "lucide-react"

import { Tool, ToolOutput } from "../../../registry/ai/tool/tool"
import { Trace } from "../../../registry/base/trace/trace"
import { figmaUrl, Grid } from "./grid"

const titles = {
  done: "Ran node --version",
  running: "Running node --version",
  error: "Failed to run pnpm --version",
}
const outputs = { done: "v24.18.0", running: null, error: "command not found: pnpm" }

type Args = Pick<ComponentProps<typeof Tool>, "status" | "title" | "icon" | "defaultOpen" | "children">

const meta: Meta<Args> = {
  title: "AI elements/Tool",
  component: Tool,
  parameters: {
    design: { type: "figma", url: figmaUrl("2711:5425") },
    docs: {
      description: {
        component: `The Tool from the Figma kit (Tool page, 2711:5425): one tool call. Put the calls of one reply in a Trace. Install with \`npx shadcn add kaungu/Wright/tool\`. [Open in Figma](${figmaUrl("2711:5425")})`,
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
  args: { status: "done", title: "Ran node --version", defaultOpen: true, children: <ToolOutput>v24.18.0</ToolOutput> },
  argTypes: {
    status: { control: "inline-radio", options: ["done", "running", "error"], description: "Figma Status" },
    title: { control: "text" },
    icon: { control: false },
    children: { control: false, description: "ToolOutput, or anything else" },
  },
}

export default meta
type Story = StoryObj<Args>

export const Playground: Story = {}

/** Every Status, closed and open, like the Figma page. */
export const States: Story = {
  render: () => (
    <Grid
      rowLabel="Status"
      rows={["done", "running", "error"] as const}
      columnLabel="Open"
      columns={["false", "true"] as const}
      cell={(status, open) => (
        <div className="w-96">
          <Tool status={status} title={titles[status]} defaultOpen={open === "true"}>
            {outputs[status] && <ToolOutput>{outputs[status]}</ToolOutput>}
          </Tool>
        </div>
      )}
    />
  ),
}

/** shadcn's example: which package managers are installed? The last tool brings its own icon. */
export const Example: Story = {
  render: () => (
    <Trace>
      <Tool title="Ran node --version">
        <ToolOutput>v24.18.0</ToolOutput>
      </Tool>
      <Tool title="Ran npm --version">
        <ToolOutput>11.6.2</ToolOutput>
      </Tool>
      <Tool status="error" title="Failed to run pnpm --version" defaultOpen>
        <ToolOutput>command not found: pnpm</ToolOutput>
      </Tool>
      <Tool status="running" title="Looking up the last deploy" icon={<DatabaseIcon />} />
    </Trace>
  ),
}
