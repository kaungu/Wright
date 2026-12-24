import type { Meta, StoryObj } from "@storybook/react-vite"

import { FancyButton } from "../../../registry/wright/fancy-button/fancy-button"
import { Separator } from "../../../registry/base/separator/separator"
import { figmaUrl } from "./grid"

const meta = {
  title: "Components/Separator",
  component: Separator,
  parameters: {
    design: { type: "figma", url: figmaUrl("2156:1792") },
    docs: {
      description: {
        component: `shadcn's Separator (Separators page, set 2156:1792): a 1px line in border-opaque, plus Figma's labelled divider (Show label + Label, kit v0.26.0) as the \`label\` prop. Install with \`npx shadcn add kaungu/Wright/separator\`. [Open in Figma](${figmaUrl("2156:1792")})`,
      },
    },
  },
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

/** Figma's Orientation as a control. */
export const Playground: Story = {
  args: { orientation: "horizontal", label: undefined },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    label: { control: "text", description: "Figma's Show label + Label (horizontal only)" },
  },
  render: (args) => (
    <div className="flex h-20 w-80 items-center justify-center">
      <Separator {...args} />
    </div>
  ),
}

/** Both orientations in context. */
export const Orientations: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-4 text-paragraph-sm">
      <div>
        <p className="text-label-sm">Wright</p>
        <p className="text-muted-foreground">The right design system.</p>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-4">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Components</span>
        <Separator orientation="vertical" />
        <span>Tokens</span>
      </div>
    </div>
  ),
}

/** Figma's Show label: false and true (Label "or"), horizontal only. */
export const ShowLabel: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-label-xs text-muted-foreground">Show label · false</span>
        <Separator />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-label-xs text-muted-foreground">Show label · true</span>
        <Separator label="or" />
      </div>
    </div>
  ),
}

/** The labelled divider in a sign-in form, between a social button and the email option. */
export const SignIn: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <FancyButton variant="outline">Continue with Google</FancyButton>
      <Separator label="or" />
      <FancyButton>Continue with email</FancyButton>
    </div>
  ),
}
