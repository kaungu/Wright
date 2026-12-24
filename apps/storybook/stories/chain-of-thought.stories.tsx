import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowUpRightIcon, GlobeIcon } from "lucide-react"

import { Badge } from "@/badge/badge"

import { ChainOfThought, ChainOfThoughtStep } from "../../../registry/ai/chain-of-thought/chain-of-thought"
import { CodeBlock, CodeBlockContent } from "../../../registry/base/code-block/code-block"
import { Trace, TraceIcon, TraceLine, TraceTitle } from "../../../registry/base/trace/trace"
import { figmaUrl, Grid } from "./grid"

const log = `install    41s
compile    38s
images   3m 52s`

const titles = {
  done: "Researched in 3 steps",
  running: "Researching",
  error: "Researched in 3 steps, 1 failed",
}

const results = [
  { title: "Image component | nextjs.org", url: "https://nextjs.org/docs/app/api-reference/components/image" },
  { title: "Build cache | vercel.com", url: "https://vercel.com/docs/deployments/troubleshoot-a-build" },
]

function Steps({ status }: { status: keyof typeof titles }) {
  return (
    <>
      <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" defaultOpen={status === "done"}>
        <CodeBlock size="sm">
          <CodeBlockContent wrap>{log}</CodeBlockContent>
        </CodeBlock>
      </ChainOfThoughtStep>
      {status === "running" && (
        <ChainOfThoughtStep status="running" title="Searching the web for next.js image cache key" />
      )}
      {status === "error" && <ChainOfThoughtStep status="error" title="Failed to search the web">The search timed out.</ChainOfThoughtStep>}
      {status === "done" && (
        <ChainOfThoughtStep title="Searched the web for next.js image cache key">
          <Trace>
            {results.map((result) => (
              <a key={result.url} href={result.url} target="_blank" rel="noreferrer">
                <TraceLine>
                  <TraceIcon>
                    <GlobeIcon />
                  </TraceIcon>
                  <TraceTitle>{result.title}</TraceTitle>
                  <TraceIcon>
                    <ArrowUpRightIcon />
                  </TraceIcon>
                </TraceLine>
              </a>
            ))}
          </Trace>
        </ChainOfThoughtStep>
      )}
      {status !== "running" && (
        <ChainOfThoughtStep title="Searched the code for cacheKey">
          <div className="flex flex-wrap gap-2">
            <Badge>next.config.ts</Badge>
            <Badge>scripts/optimize-images.ts</Badge>
          </div>
        </ChainOfThoughtStep>
      )}
    </>
  )
}

const meta = {
  title: "AI elements/Chain of thought",
  component: ChainOfThought,
  parameters: {
    design: { type: "figma", url: figmaUrl("2711:3335") },
    docs: {
      description: {
        component: `The ChainOfThought from the Figma kit (Chain of thought page, 2711:3335): the steps an agent took to reach an answer. It is open while the agent works and closes when it's done. Install with \`npx shadcn add kaungu/Wright/chain-of-thought\`. [Open in Figma](${figmaUrl("2711:3335")})`,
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
  args: { status: "done", title: "Researched in 3 steps", defaultOpen: true, children: <Steps status="done" /> },
  argTypes: {
    status: { control: "inline-radio", options: ["done", "running", "error"], description: "Figma Status" },
    title: { control: "text" },
    children: { control: false, description: "ChainOfThoughtStep, Figma Steps" },
  },
} satisfies Meta<typeof ChainOfThought>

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
          <ChainOfThought status={status} title={titles[status]} defaultOpen={open === "true"}>
            <Steps status={status} />
          </ChainOfThought>
        </div>
      )}
    />
  ),
}
