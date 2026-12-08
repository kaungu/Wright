import type { Meta, StoryObj } from "@storybook/react-vite"

import { Checkbox } from "../../../registry/base/checkbox/checkbox"
import { Input } from "../../../registry/base/input/input"
import { Label } from "../../../registry/base/label/label"
import { figmaUrl } from "./grid"

const meta = {
  title: "Components/Label",
  component: Label,
  parameters: {
    design: { type: "figma", url: figmaUrl("2164:1018") },
    docs: {
      description: {
        component: `shadcn's Label with Wright's Label/Small text in content-primary (Labels page, set 2164:1018). It dims to 50% next to a disabled control. Install with \`npx shadcn add kaungu/Wright/label\`. [Open in Figma](${figmaUrl("2164:1018")})`,
      },
    },
  },
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = { args: { children: "Label" } }

/** Default and Disabled, as in Figma, plus a label beside a checkbox and above an input. */
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Label>Label</Label>
      <div className="group" data-disabled="true">
        <Label>Disabled label</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="l-terms" />
        <Label htmlFor="l-terms">Accept terms and conditions</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="l-terms-off" disabled />
        <Label htmlFor="l-terms-off">Disabled checkbox</Label>
      </div>
      <div className="flex w-80 flex-col gap-2">
        <Label htmlFor="l-email">Email</Label>
        <Input id="l-email" placeholder="you@example.com" />
      </div>
    </div>
  ),
}
