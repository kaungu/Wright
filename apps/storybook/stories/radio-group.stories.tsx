import type { Meta, StoryObj } from "@storybook/react-vite"

import { Label } from "../../../registry/base/label/label"
import { RadioGroup, RadioGroupItem } from "../../../registry/base/radio-group/radio-group"
import { Grid, figmaUrl } from "./grid"

const checked = ["Unchecked", "Checked"] as const
const states = ["Default", "Focus", "Disabled", "Invalid"] as const
const pseudo = { focusVisible: '[data-force="focus"] [data-slot="radio-group-item"]' }
const options = ["Default", "Comfortable", "Compact"]

const meta = {
  title: "Components/Radio group",
  component: RadioGroup,
  parameters: {
    design: { type: "figma", url: figmaUrl("111:46") },
    docs: {
      description: {
        component: `The Radio from the Figma kit (Radio groups page: Radio 111:46, RadioGroup 111:81): shadcn's Base UI Radio Group in Wright's look. A 16px Skeuo inset circle that keeps its background when checked and shows an 8px inverse-primary dot; focus and invalid rings from the Wright tokens. Pair each item with a Label 12px away. Install with \`npx shadcn add kaungu/Wright/radio-group\`. [Open in Figma](${figmaUrl("111:46")})`,
      },
    },
  },
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

function Items({ prefix }: { prefix: string }) {
  return options.map((o) => (
    <div key={o} className="flex items-center gap-3">
      <RadioGroupItem value={o} id={`${prefix}-${o}`} />
      <Label htmlFor={`${prefix}-${o}`}>{o}</Label>
    </div>
  ))
}

/** A vertical group (gap 12), as Figma's Layout=vertical. */
export const Playground: Story = {
  args: { defaultValue: "Comfortable", disabled: false },
  render: (args) => (
    <RadioGroup {...args}>
      <Items prefix="pg" />
    </RadioGroup>
  ),
}

/** Figma's Layout=horizontal: a row with 24 between items. */
export const Horizontal: Story = {
  render: () => (
    <RadioGroup defaultValue="Comfortable" className="flex gap-6">
      <Items prefix="h" />
    </RadioGroup>
  ),
}

/** Every value in every state, like the Figma grid. Focus is forced with the pseudo-states addon. */
export const States: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Checked"
      rows={checked}
      columnLabel="State"
      columns={states}
      force={(state) => (state === "Focus" ? "focus" : undefined)}
      cell={(value, state) => (
        <RadioGroup defaultValue={value === "Checked" ? "a" : undefined} disabled={state === "Disabled"}>
          <div className="flex items-center gap-3">
            <RadioGroupItem value="a" id={`${value}-${state}`} aria-invalid={state === "Invalid" || undefined} />
            <Label htmlFor={`${value}-${state}`}>Comfortable</Label>
          </div>
        </RadioGroup>
      )}
    />
  ),
}
