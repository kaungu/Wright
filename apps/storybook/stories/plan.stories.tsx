import type { ComponentProps } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Plan, PlanStep } from "../../../registry/ai/plan/plan"
import { figmaUrl, Grid } from "./grid"

const steps = ["Install @base-ui/react", "Replace the Radix imports", "Rename asChild to render", "Run the type checker"]

function Steps({ done }: { done: number }) {
  return steps.map((step, index) => (
    <PlanStep key={step} status={index < done ? "done" : index === done ? "running" : "pending"}>
      {step}
    </PlanStep>
  ))
}

type Args = Pick<ComponentProps<typeof Plan>, "status" | "title" | "description" | "defaultOpen" | "children">

const meta: Meta<Args> = {
  title: "AI elements/Plan",
  component: Plan,
  parameters: {
    design: { type: "figma", url: figmaUrl("2711:3581") },
    docs: {
      description: {
        component: `The Plan from the Figma kit (Plan page, 2711:3581): what an agent is going to do and how far it is. Install with \`npx shadcn add kaungu/Wright/plan\`. [Open in Figma](${figmaUrl("2711:3581")})`,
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
  args: { status: "running", title: "Plan: migrate to Base UI", description: "1 of 4 done", children: <Steps done={1} /> },
  argTypes: {
    status: { control: "inline-radio", options: ["running", "done"], description: "Figma Status" },
    title: { control: "text" },
    description: { control: "text" },
    children: { control: false, description: "PlanStep, Figma Steps" },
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
      rows={["running", "done"] as const}
      columnLabel="Open"
      columns={["false", "true"] as const}
      cell={(status, open) => (
        <div className="w-96">
          <Plan
            status={status}
            title="Plan: migrate to Base UI"
            description={status === "done" ? "4 of 4 done" : "1 of 4 done"}
            defaultOpen={open === "true"}
          >
            <Steps done={status === "done" ? 4 : 1} />
          </Plan>
        </div>
      )}
    />
  ),
}
