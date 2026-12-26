import type { Meta, StoryObj } from "@storybook/react-vite"

import { Task, TaskStep } from "../../../registry/ai/task/task"
import { figmaUrl, Grid } from "./grid"

const titles = {
  done: "Found the project files",
  running: "Updating the page metadata",
  error: "Failed to update the page metadata",
}

function Steps({ status }: { status: keyof typeof titles }) {
  if (status === "done") {
    return (
      <>
        <TaskStep>Searched for generateMetadata</TaskStep>
        <TaskStep>Read app/layout.tsx</TaskStep>
        <TaskStep>Read app/page.tsx</TaskStep>
      </>
    )
  }
  return (
    <>
      <TaskStep>Edited app/layout.tsx</TaskStep>
      <TaskStep status={status}>{status === "running" ? "Editing app/page.tsx" : "Failed to edit app/page.tsx"}</TaskStep>
    </>
  )
}

const meta = {
  title: "AI elements/Task",
  component: Task,
  parameters: {
    design: { type: "figma", url: figmaUrl("2711:4710") },
    docs: {
      description: {
        component: `The Task from the Figma kit (Task page, 2711:4710): one piece of an agent's work. It is open while it runs and closes when it's done. Install with \`npx shadcn add kaungu/Wright/task\`. [Open in Figma](${figmaUrl("2711:4710")})`,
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
  args: { status: "done", title: "Found the project files", defaultOpen: true, children: <Steps status="done" /> },
  argTypes: {
    status: { control: "inline-radio", options: ["done", "running", "error"], description: "Figma Status" },
    title: { control: "text" },
    children: { control: false, description: "TaskStep, Figma Steps" },
  },
} satisfies Meta<typeof Task>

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
          <Task status={status} title={titles[status]} defaultOpen={open === "true"}>
            <Steps status={status} />
          </Task>
        </div>
      )}
    />
  ),
}
