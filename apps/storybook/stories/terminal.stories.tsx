import type { Meta, StoryObj } from "@storybook/react-vite"

import { Terminal } from "../../../registry/ai/terminal/terminal"
import { figmaUrl, Grid } from "./grid"

const outputs = {
  done: `✓ lib/ai.test.ts (6 tests) 41ms
✓ components/chat.test.tsx (9 tests) 212ms

Tests  15 passed (15)`,
  running: "✓ lib/ai.test.ts (6 tests) 41ms",
  error: `✓ lib/ai.test.ts (6 tests) 41ms
✗ components/chat.test.tsx (1 failed)`,
}

const meta = {
  title: "AI elements/Terminal",
  component: Terminal,
  parameters: {
    design: { type: "figma", url: figmaUrl("2711:4945") },
    docs: {
      description: {
        component: `The Terminal from the Figma kit (Terminal page, 2711:4945): a command and its output. It is open while output arrives and closes when the command ends. Install with \`npx shadcn add kaungu/Wright/terminal\`. [Open in Figma](${figmaUrl("2711:4945")})`,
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
  args: { command: "pnpm test", status: "done", defaultOpen: true, children: outputs.done },
  argTypes: {
    status: { control: "inline-radio", options: ["done", "running", "error"], description: "Figma Status" },
    command: { control: "text" },
    exitCode: { control: "number", description: "Used when the status is error" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Terminal>

export default meta
type Story = StoryObj<typeof meta>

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
          <Terminal command="pnpm test" status={status} exitCode={1} defaultOpen={open === "true"}>
            {outputs[status]}
          </Terminal>
        </div>
      )}
    />
  ),
}
