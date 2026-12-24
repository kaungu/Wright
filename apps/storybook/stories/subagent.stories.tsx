import type { Meta, StoryObj } from "@storybook/react-vite"

import { Subagent, SubagentReport, SubagentStep, SubagentSteps } from "../../../registry/ai/subagent/subagent"
import { CodeBlock, CodeBlockContent } from "../../../registry/base/code-block/code-block"
import { figmaUrl, Grid } from "./grid"

function Output({ children }: { children: string }) {
  return (
    <CodeBlock size="sm">
      <CodeBlockContent wrap>{children}</CodeBlockContent>
    </CodeBlock>
  )
}

function Work({ status }: { status: "done" | "running" | "error" }) {
  return (
    <>
      <SubagentSteps>
        <SubagentStep title="Ran grep -rn cacheKey scripts">
          <Output>scripts/optimize-images.ts:14: const cacheKey = process.env.COMMIT_SHA</Output>
        </SubagentStep>
        {status === "done" && (
          <SubagentStep title="Ran ls public/images | wc -l">
            <Output>1240</Output>
          </SubagentStep>
        )}
        {status === "running" && <SubagentStep status="running" title="Running ls public/images | wc -l" />}
        {status === "error" && <SubagentStep status="error" title="Failed to run ls public/images | wc -l" />}
      </SubagentSteps>
      {status === "done" && (
        <SubagentReport>
          The cache is keyed on the commit SHA, so every deploy misses it and optimizes all 1,240 images again.
        </SubagentReport>
      )}
    </>
  )
}

const meta = {
  title: "AI elements/Subagent",
  component: Subagent,
  parameters: {
    design: { type: "figma", url: figmaUrl("2711:4467") },
    docs: {
      description: {
        component: `The Subagent from the Figma kit (Subagent page, 2711:4467): another agent's work inside a reply, with its steps and the report it came back with. Install with \`npx shadcn add kaungu/Wright/subagent\`. [Open in Figma](${figmaUrl("2711:4467")})`,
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
  args: { status: "done", name: "research", defaultOpen: true, children: <Work status="done" /> },
  argTypes: {
    status: { control: "inline-radio", options: ["done", "running", "error"], description: "Figma Status" },
    name: { control: "text" },
    children: { control: false, description: "SubagentSteps and SubagentReport, Figma Steps and Report" },
  },
} satisfies Meta<typeof Subagent>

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
          <Subagent status={status} name="research" defaultOpen={open === "true"}>
            <Work status={status} />
          </Subagent>
        </div>
      )}
    />
  ),
}
