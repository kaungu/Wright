import type { Meta, StoryObj } from "@storybook/react-vite"

import { Suggestion, SuggestionGroup } from "../../../registry/ai/suggestion/suggestion"
import { figmaUrl, Grid } from "./grid"

const suggestions = [
  "Add a dark mode toggle",
  "Fix the failing build",
  "Write tests for the form",
  "Upgrade to Next.js 16",
  "Add a loading state",
  "Find unused dependencies",
]
const states = ["default", "hover", "active", "focus-visible", "disabled"] as const

const meta = {
  title: "AI elements/Suggestion",
  component: Suggestion,
  parameters: {
    design: { type: "figma", url: figmaUrl("2712:3894") },
    pseudo: {
      hover: ['[data-force="hover"] button'],
      active: ['[data-force="active"] button'],
      focusVisible: ['[data-force="focus-visible"] button'],
    },
    docs: {
      description: {
        component: `The Suggestion from the Figma kit (Suggestion page: Suggestion 2712:3894, Suggestion.Group 2712:3965): a prompt a person can send with one click. Install with \`npx shadcn add kaungu/Wright/suggestion\`. [Open in Figma](${figmaUrl("2712:3894")})`,
      },
    },
  },
  args: { children: "Add a dark mode toggle", disabled: false },
} satisfies Meta<typeof Suggestion>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const States: Story = {
  render: () => (
    <Grid
      rowLabel=""
      rows={["Suggestion"] as const}
      columnLabel="State"
      columns={states}
      force={(state) => (state === "default" || state === "disabled" ? undefined : state)}
      cell={(_, state) => <Suggestion disabled={state === "disabled"}>Add a dark mode toggle</Suggestion>}
    />
  ),
}

/** Suggestion.Group: one row that scrolls sideways and fades where there is more. */
export const Group: Story = {
  render: () => (
    <div className="w-lg max-w-full">
      <SuggestionGroup>
        {suggestions.map((suggestion) => (
          <Suggestion key={suggestion}>{suggestion}</Suggestion>
        ))}
      </SuggestionGroup>
    </div>
  ),
}
