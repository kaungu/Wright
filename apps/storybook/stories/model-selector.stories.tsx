import type { Meta, StoryObj } from "@storybook/react-vite"

import { ModelSelector } from "../../../registry/ai/model-selector/model-selector"
import { figmaUrl } from "./grid"

const models = [
  {
    label: "OpenAI",
    options: [
      { value: "gpt-5", label: "GPT-5" },
      { value: "gpt-5-mini", label: "GPT-5 mini" },
    ],
  },
  {
    label: "Anthropic",
    options: [
      { value: "claude-sonnet-4-5", label: "Claude Sonnet 4.5" },
      { value: "claude-haiku-4-5", label: "Claude Haiku 4.5" },
    ],
  },
]
const efforts = [
  {
    label: "Effort",
    options: [
      { value: "low", label: "Low" },
      { value: "medium", label: "Medium" },
      { value: "high", label: "High" },
    ],
  },
]

const meta = {
  title: "AI elements/Model selector",
  component: ModelSelector,
  parameters: {
    design: { type: "figma", url: figmaUrl("2712:3432") },
    docs: {
      description: {
        component: `The ModelSelector from the Figma kit (Model selector page: ModelSelector 2712:3432, ModelSelector.Menu 2712:3302): picks a model, or how much effort it puts in. It sits in the toolbar of the Prompt input. Install with \`npx shadcn add kaungu/Wright/model-selector\`. [Open in Figma](${figmaUrl("2712:3432")})`,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="min-h-64">
        <Story />
      </div>
    ),
  ],
  args: { groups: models, defaultValue: "gpt-5" },
  argTypes: {
    groups: { control: "object" },
    label: { control: "text" },
  },
} satisfies Meta<typeof ModelSelector>

export default meta
type Story = StoryObj<typeof meta>

/** Figma Type model. */
export const Playground: Story = {}

/** Figma Type effort: the same component with one group and a word before the value. */
export const Effort: Story = { args: { groups: efforts, defaultValue: "medium", label: "Effort" } }

export const Open: Story = { args: { defaultOpen: true } }

export const EffortOpen: Story = { args: { ...Effort.args, defaultOpen: true } }
