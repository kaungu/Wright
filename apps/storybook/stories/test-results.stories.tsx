import type { ComponentProps } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { TestResults, TestResultsSuite, TestResultsTest } from "../../../registry/ai/test-results/test-results"
import { figmaUrl, Grid } from "./grid"

function Suites({ failed }: { failed: boolean }) {
  return (
    <>
      <TestResultsSuite name="cart.test.ts" total={3}>
        <TestResultsTest name="adds an item" />
        <TestResultsTest name="removes an item" />
        <TestResultsTest name="adds up the total" />
      </TestResultsSuite>
      <TestResultsSuite name="payment.test.ts" total={2} failed={failed ? 1 : 0}>
        <TestResultsTest name="charges the saved card" />
        <TestResultsTest name="retries a declined card" status={failed ? "failed" : "passed"} defaultOpen>
          {failed && "Expected 2 charge attempts, received 1"}
        </TestResultsTest>
      </TestResultsSuite>
    </>
  )
}

type Args = Pick<
  ComponentProps<typeof TestResults>,
  "status" | "command" | "total" | "failed" | "skipped" | "defaultOpen" | "children"
>

const meta: Meta<Args> = {
  title: "AI elements/Test results",
  component: TestResults,
  parameters: {
    design: { type: "figma", url: figmaUrl("2711:5239") },
    docs: {
      description: {
        component: `The TestResults from the Figma kit (Test results page, 2711:5239): the totals of a test run, one line per file and per test, and the error of a test that failed. While the tests run it is a plain line. Install with \`npx shadcn add kaungu/Wright/test-results\`. [Open in Figma](${figmaUrl("2711:5239")})`,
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
  args: { total: 5, failed: 1, command: "pnpm test checkout", defaultOpen: true, children: <Suites failed /> },
  argTypes: {
    status: { control: "inline-radio", options: ["passed", "failed", "running"], description: "Figma Status. Passed or failed is read from the counts" },
    total: { control: "number" },
    failed: { control: "number" },
    skipped: { control: "number" },
    children: { control: false, description: "TestResultsSuite, Figma Suites" },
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
      rows={["failed", "passed", "running"] as const}
      columnLabel="Open"
      columns={["false", "true"] as const}
      cell={(status, open) => (
        <div className="w-96">
          <TestResults
            status={status}
            command="pnpm test checkout"
            total={5}
            failed={status === "failed" ? 1 : 0}
            defaultOpen={open === "true"}
          >
            <Suites failed={status === "failed"} />
          </TestResults>
        </div>
      )}
    />
  ),
}

/** A test that was skipped keeps its place in the list. */
export const Skipped: Story = {
  args: {
    total: 3,
    failed: 0,
    skipped: 1,
    children: (
      <TestResultsSuite name="user-api.test.ts" total={3} skipped={1} defaultOpen>
        <TestResultsTest name="creates a user" />
        <TestResultsTest name="updates a user profile" />
        <TestResultsTest name="deletes a user" status="skipped" />
      </TestResultsSuite>
    ),
  },
}
