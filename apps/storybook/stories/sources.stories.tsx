import type { ComponentProps } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Source, Sources } from "../../../registry/ai/sources/sources"
import { figmaUrl } from "./grid"

const links = (
  <>
    <Source href="https://docs.astro.build/en/install-and-setup/" title="Install Astro" host="docs.astro.build" />
    <Source href="https://www.npmjs.com/package/create-astro" title="create-astro" host="npmjs.com" />
    <Source href="https://pnpm.io/cli/create" title="pnpm create" host="pnpm.io" />
  </>
)

type Args = Pick<ComponentProps<typeof Sources>, "count" | "defaultOpen" | "children">

const meta: Meta<Args> = {
  title: "AI elements/Sources",
  component: Sources,
  parameters: {
    design: { type: "figma", url: figmaUrl("2711:4090") },
    docs: {
      description: {
        component: `The Sources from the Figma kit (Sources page, 2711:4090): the pages an answer used. Each one opens in a new tab. Install with \`npx shadcn add kaungu/Wright/sources\`. [Open in Figma](${figmaUrl("2711:4090")})`,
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
  args: { count: 3, children: links },
  argTypes: {
    count: { control: "number" },
    children: { control: false, description: "Source, Figma Sources" },
  },
}

export default meta
type Story = StoryObj<Args>

export const Playground: Story = {}

export const Open: Story = { args: { defaultOpen: true } }
