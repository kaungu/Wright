import type { ComponentProps } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { StackTrace } from "../../../registry/ai/stack-trace/stack-trace"
import { figmaUrl } from "./grid"

const stack = `TypeError: Cannot read properties of undefined (reading 'email')
    at seedUsers (prisma/seed.ts:27:34)
    at main (prisma/seed.ts:51:9)
    at Module._compile (node:internal/modules/cjs/loader:1554:14)
    at Object.transformer (node_modules/tsx/dist/register.cjs:3:1104)
    at Module.load (node:internal/modules/cjs/loader:1289:32)
    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)`

type Args = Pick<ComponentProps<typeof StackTrace>, "stack" | "defaultOpen" | "getFrameHref">

const meta: Meta<Args> = {
  title: "AI elements/Stack trace",
  component: StackTrace,
  parameters: {
    design: { type: "figma", url: figmaUrl("2711:4216") },
    docs: {
      description: {
        component: `The StackTrace from the Figma kit (Stack trace page, 2711:4216): an error and where it came from. It reads the stack, lists your files first and folds the framework's frames away. Install with \`npx shadcn add kaungu/Wright/stack-trace\`. [Open in Figma](${figmaUrl("2711:4216")})`,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
  args: { stack, defaultOpen: true, getFrameHref: (frame) => `#${frame.file}:${frame.line}` },
  argTypes: {
    stack: { control: "text", description: "The error's stack, as text" },
  },
}

export default meta
type Story = StoryObj<Args>

export const Playground: Story = {}

export const Closed: Story = { args: { defaultOpen: false } }
