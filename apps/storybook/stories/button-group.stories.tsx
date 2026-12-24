import type { Meta, StoryObj } from "@storybook/react-vite"
import { ChevronDown } from "lucide-react"

import { FancyButton } from "@/fancy-button/fancy-button"

import { ButtonGroup, ButtonGroupSeparator } from "../../../registry/base/button-group/button-group"
import { Grid, figmaUrl } from "./grid"

const layouts = ["horizontal", "vertical", "split"] as const
const sizes = ["xs", "sm", "md", "lg"] as const
const names: Record<string, string> = { xs: "X Small · xs", sm: "Small · sm", md: "Medium · md", lg: "Large · lg" }
const cap = (v: string) => names[v] ?? v[0].toUpperCase() + v.slice(1)
const icon = { xs: "icon-xs", sm: "icon-sm", md: "icon-md", lg: "icon-lg" } as const

function Example({ layout, size, dividers }: { layout: (typeof layouts)[number]; size: (typeof sizes)[number]; dividers: boolean }) {
  if (layout === "split")
    return (
      <ButtonGroup>
        <FancyButton size={size}>Save</FancyButton>
        {dividers && <ButtonGroupSeparator />}
        <FancyButton size={icon[size]} aria-label="More options">
          <ChevronDown />
        </FancyButton>
      </ButtonGroup>
    )
  const labels = ["Archive", "Report", "Snooze"]
  return (
    <ButtonGroup orientation={layout}>
      {labels.map((label, i) => [
        dividers && i > 0 ? <ButtonGroupSeparator key={label + "-sep"} orientation={layout === "vertical" ? "horizontal" : "vertical"} /> : null,
        <FancyButton key={label} variant={dividers ? "secondary" : "outline"} size={size}>
          {label}
        </FancyButton>,
      ])}
    </ButtonGroup>
  )
}

const meta = {
  title: "Components/Button Group",
  component: ButtonGroup,
  parameters: {
    design: { type: "figma", url: figmaUrl("106:57") },
    docs: {
      description: {
        component: `shadcn's Button Group for Wright Buttons (Button groups page, set 106:57): inner corners are square, each end keeps its Button's radius, and touching borders merge. Dividers adds a Separator between segments. Install with \`npx shadcn add kaungu/Wright/button-group\`. [Open in Figma](${figmaUrl("106:57")})`,
      },
    },
  },
} satisfies Meta<typeof ButtonGroup>

export default meta
type Story = StoryObj<typeof meta>

type PlaygroundArgs = { layout: (typeof layouts)[number]; size: (typeof sizes)[number]; dividers: boolean }

/** Figma's properties as controls: Layout, Size and Dividers. */
export const Playground: StoryObj<PlaygroundArgs> = {
  args: { layout: "horizontal", size: "sm", dividers: false },
  argTypes: { layout: { control: "inline-radio", options: layouts }, size: { control: "inline-radio", options: sizes } },
  render: (args) => <Example {...args} />,
}

/** Every layout at every size, like the Figma grid. */
export const Layouts: Story = {
  render: () => (
    <Grid rowLabel="Size" rows={sizes} columnLabel="Layout" columns={layouts} name={cap} cell={(size, layout) => <Example layout={layout} size={size} dividers={false} />} />
  ),
}

/** Dividers on: for segments without a border of their own (secondary, ghost, solid). */
export const Dividers: Story = {
  render: () => (
    <Grid rowLabel="Size" rows={sizes} columnLabel="Layout" columns={layouts} name={cap} cell={(size, layout) => <Example layout={layout} size={size} dividers />} />
  ),
}
