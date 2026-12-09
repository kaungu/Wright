import type { Meta, StoryObj } from "@storybook/react-vite"
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "../../../registry/base/toggle-group/toggle-group"
import { Grid, figmaUrl } from "./grid"

const variants = ["default", "outline"] as const
const spacings = ["0", "2"] as const

function Group({ variant, spacing, size }: { variant: (typeof variants)[number]; spacing: number; size?: "sm" | "default" | "lg" }) {
  return (
    <ToggleGroup variant={variant} spacing={spacing} size={size} multiple defaultValue={["bold"]}>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline" disabled>
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

const meta = {
  title: "Components/Toggle group",
  component: ToggleGroup,
  parameters: {
    design: { type: "figma", url: figmaUrl("2205:1688") },
    docs: {
      description: {
        component: `shadcn's Toggle group (Base UI) in Wright's look (Toggle groups page, ToggleGroup 2205:1688 and ToggleGroup.Item 2205:1341): Toggles joined into one control. With spacing 0 the items share corners and outline items share borders, as Figma's Position first / middle / last. Install with \`npx shadcn add kaungu/Wright/toggle-group\` (it brings Toggle). [Open in Figma](${figmaUrl("2205:1688")})`,
      },
    },
  },
} satisfies Meta<typeof ToggleGroup>

export default meta
type Story = StoryObj<typeof meta>

/** Bold, italic and underline; bold starts pressed, underline is disabled. */
export const Playground: Story = {
  args: { variant: "default", spacing: 0 },
  argTypes: { variant: { control: "inline-radio", options: variants }, spacing: { control: "inline-radio", options: [0, 2] } },
  render: (args) => <Group variant={args.variant ?? "default"} spacing={Number(args.spacing ?? 0)} />,
}

/** Variant down the side, spacing across, like the Figma grid. */
export const States: Story = {
  render: () => (
    <Grid
      rowLabel="Variant"
      rows={variants}
      columnLabel="Spacing"
      columns={spacings}
      cell={(variant, spacing) => <Group variant={variant} spacing={Number(spacing)} />}
    />
  ),
}

/** The three sizes, joined. */
export const Sizes: Story = {
  render: () => (
    <Grid
      rowLabel="Variant"
      rows={variants}
      columnLabel="Size"
      columns={["sm", "default", "lg"] as const}
      cell={(variant, size) => <Group variant={variant} spacing={0} size={size} />}
    />
  ),
}
