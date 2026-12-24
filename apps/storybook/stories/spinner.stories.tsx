import type { Meta, StoryObj } from "@storybook/react-vite"

import { FancyButton } from "@/fancy-button/fancy-button"
import { Spinner } from "@/spinner/spinner"

import { Grid, figmaUrl } from "./grid"

const meta = {
  title: "Components/Spinner",
  component: Spinner,
  parameters: {
    design: { type: "figma", url: figmaUrl("123:4") },
    docs: {
      description: {
        component: `The Spinner from the Figma kit (Progress indicators page, component 123:4): lucide loader-circle, 16px, muted on its own. Install with \`npx shadcn add kaungu/Wright/spinner\`. [Open in Figma](${figmaUrl("123:4")})`,
      },
    },
  },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

/** On its own: 16px in muted-foreground (Figma's content-secondary). */
export const Default: Story = {}

/** Stopped, so the shape can be compared with Figma. */
export const Paused: Story = {
  args: { className: "animate-none" },
}

/** Inside a Button it takes the label colour and the button's icon size: 12, 16, 20 and 24. */
export const InButton: Story = {
  render: () => (
    <Grid
      rowLabel="Variant"
      rows={["default", "brand", "secondary", "outline", "ghost", "destructive", "link"] as const}
      columnLabel="Size"
      columns={["xs", "sm", "md", "lg"] as const}
      name={(value) => ({ xs: "X Small · xs", sm: "Small · sm", md: "Medium · md", lg: "Large · lg" })[value as "xs"] ?? value}
      cell={(variant, size) => (
        <FancyButton variant={variant} size={size} disabled>
          <Spinner />
          Saving
        </FancyButton>
      )}
    />
  ),
}
