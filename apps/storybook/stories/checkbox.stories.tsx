import type { Meta, StoryObj } from "@storybook/react-vite"

import { Checkbox } from "../../../registry/base/checkbox/checkbox"
import { Label } from "../../../registry/base/label/label"
import { Grid, figmaUrl } from "./grid"

const values = ["Unchecked", "Checked", "Indeterminate"] as const
const states = ["Default", "Focus", "Disabled", "Invalid"] as const
const pseudo = { focusVisible: '[data-force="focus"] [data-slot="checkbox"]' }

function Row({ value, state, id }: { value: (typeof values)[number]; state: (typeof states)[number]; id: string }) {
  return (
    <div className="flex items-center gap-3">
      <Checkbox
        id={id}
        defaultChecked={value === "Checked"}
        indeterminate={value === "Indeterminate"}
        disabled={state === "Disabled"}
        aria-invalid={state === "Invalid" || undefined}
      />
      <Label htmlFor={id}>Accept terms and conditions</Label>
    </div>
  )
}

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  parameters: {
    design: { type: "figma", url: figmaUrl("109:78") },
    docs: {
      description: {
        component: `shadcn's Checkbox (Base UI) in Wright's look (Checkboxes page, set 109:78): a 16px box with the Skeuo inset, inverse-primary when checked or indeterminate, focus and invalid rings from the Wright tokens. Pair it with Label (or FieldLabel) 12px away. Install with \`npx shadcn add kaungu/Wright/checkbox\`. [Open in Figma](${figmaUrl("109:78")})`,
      },
    },
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

/** One checkbox with its label. */
export const Playground: Story = {
  args: { defaultChecked: false, indeterminate: false, disabled: false },
  render: (args) => (
    <div className="flex items-center gap-3">
      <Checkbox id="playground" {...args} />
      <Label htmlFor="playground">Accept terms and conditions</Label>
    </div>
  ),
}

/** Every value in every state, like the Figma grid. Focus is forced with the pseudo-states addon. */
export const States: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Value"
      rows={values}
      columnLabel="State"
      columns={states}
      force={(state) => (state === "Focus" ? "focus" : undefined)}
      cell={(value, state) => <Row value={value} state={state} id={`${value}-${state}`} />}
    />
  ),
}
