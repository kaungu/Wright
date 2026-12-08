import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowUpRight, Check } from "lucide-react"

import { Badge, BadgeDot } from "@/badge/badge"

import { Grid, figmaUrl } from "./grid"

const variants = ["subtle", "solid", "outline"] as const
const sizes = ["xs", "sm", "md", "lg"] as const
const intents = ["neutral", "brand", "success", "warning", "danger"] as const
const names: Record<string, string> = { xs: "X Small · xs", sm: "Small · sm", md: "Medium · md", lg: "Large · lg" }
const cap = (v: string) => names[v] ?? v[0].toUpperCase() + v.slice(1)

const meta = {
  title: "Components/Badge",
  component: Badge,
  parameters: {
    design: { type: "figma", url: figmaUrl("95:14") },
    docs: {
      description: {
        component: `The Badge from the Figma kit (Badges page, set 95:14): subtle, solid or outline, in four sizes. The colour comes from the Intent (\`data-intent\`), not the variant. BadgeDot is the Status dot. Install with \`npx shadcn add kaungu/Wright/badge\`. [Open in Figma](${figmaUrl("95:14")})`,
      },
    },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

type PlaygroundArgs = {
  variant: (typeof variants)[number]
  size: (typeof sizes)[number]
  intent: (typeof intents)[number]
  label: string
  iconStart: boolean
  showDot: boolean
  iconEnd: boolean
}

/** Figma's properties as controls: Variant, Size, Intent, Label, Icon start, Show dot and Icon end. */
export const Playground: StoryObj<PlaygroundArgs> = {
  args: { variant: "subtle", size: "xs", intent: "neutral", label: "Badge", iconStart: false, showDot: false, iconEnd: false },
  argTypes: {
    variant: { control: "inline-radio", options: variants },
    size: { control: "inline-radio", options: sizes },
    intent: { control: "select", options: intents },
  },
  render: ({ variant, size, intent, label, iconStart, showDot, iconEnd }) => (
    <Badge variant={variant} size={size} data-intent={intent}>
      {showDot && <BadgeDot />}
      {iconStart && <Check />}
      {label}
      {iconEnd && <ArrowUpRight />}
    </Badge>
  ),
}

/** Every variant in every Intent. */
export const Intents: Story = {
  render: () => (
    <Grid
      rowLabel="Intent"
      rows={intents}
      columnLabel="Variant"
      columns={variants}
      name={cap}
      cell={(intent, variant) => (
        <Badge variant={variant} data-intent={intent}>
          Badge
        </Badge>
      )}
    />
  ),
}

/** Every size, with the dot and both icons. */
export const Sizes: Story = {
  render: () => (
    <Grid
      rowLabel="Size"
      rows={sizes}
      columnLabel="Variant"
      columns={variants}
      name={cap}
      cell={(size, variant) => (
        <div className="flex items-center gap-2" data-intent="success">
          <Badge variant={variant} size={size}>
            Badge
          </Badge>
          <Badge variant={variant} size={size}>
            <BadgeDot />
            Live
          </Badge>
          <Badge variant={variant} size={size}>
            <Check />
            Paid
            <ArrowUpRight />
          </Badge>
        </div>
      )}
    />
  ),
}

/** A dot can take its own Intent: a red Live dot on a neutral badge. shadcn's variant names still work. */
export const Examples: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>
        <BadgeDot data-intent="danger" />
        Live
      </Badge>
      <Badge variant="default">default (solid)</Badge>
      <Badge variant="secondary">secondary (subtle)</Badge>
      <Badge variant="destructive">destructive (subtle danger)</Badge>
      <Badge render={<a href="#badge" />} variant="outline" data-intent="brand">
        A link
        <ArrowUpRight />
      </Badge>
    </div>
  ),
}
