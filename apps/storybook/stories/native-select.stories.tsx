import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "../../../registry/base/native-select/native-select"
import { Grid, figmaUrl } from "./grid"

const sizes = ["default", "sm"] as const
const states = ["Default", "Focus", "Disabled", "Invalid"] as const
const pseudo = { focusVisible: '[data-force="focus"] [data-slot="native-select"]' }

function Options() {
  return (
    <>
      <NativeSelectOption value="">Select status</NativeSelectOption>
      <NativeSelectOption value="todo">Todo</NativeSelectOption>
      <NativeSelectOption value="in-progress">In Progress</NativeSelectOption>
      <NativeSelectOption value="done">Done</NativeSelectOption>
      <NativeSelectOption value="cancelled">Cancelled</NativeSelectOption>
    </>
  )
}

const meta = {
  title: "Components/Native Select",
  component: NativeSelect,
  parameters: {
    design: { type: "figma", url: figmaUrl("2502:2827") },
    docs: {
      description: {
        component: `shadcn's Native Select in Wright's look (Native selects page, NativeSelect 2502:2827): the browser's own select, styled like the Input: 36 tall (32 at \`size="sm"\`), radius-lg, background-primary with the Skeuo inset, Paragraph/Small, a content-secondary chevron, and the Wright focus and invalid rings. Use it on phones and in dense forms; use Select when you need a styled popup. Install with \`npx shadcn add kaungu/Wright/native-select\`. [Open in Figma](${figmaUrl("2502:2827")})`,
      },
    },
  },
  args: { size: "default", disabled: false, "aria-invalid": false },
  argTypes: {
    size: { control: "inline-radio", options: sizes, description: "Figma Size: Default | Small" },
  },
} satisfies Meta<typeof NativeSelect>

export default meta
type Story = StoryObj<typeof meta>

/** shadcn's docs example: a status picker. */
export const Playground: Story = {
  render: (args) => (
    <NativeSelect className="w-55" {...args}>
      <Options />
    </NativeSelect>
  ),
}

/** Figma's grid: Size down the side, State across. Focus is forced with the pseudo-states addon. */
export const States: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Size"
      rows={sizes}
      columnLabel="State"
      columns={states}
      name={(v) => ({ default: "Default", sm: "Small · sm" })[v as string] ?? v}
      force={(state) => (state === "Focus" ? "focus" : undefined)}
      cell={(size, state) => (
        <NativeSelect
          className="w-55"
          size={size}
          disabled={state === "Disabled"}
          aria-invalid={state === "Invalid" || undefined}
        >
          <Options />
        </NativeSelect>
      )}
    />
  ),
}

/** Option groups, from shadcn's groups example. */
export const Groups: Story = {
  render: () => (
    <NativeSelect className="w-55">
      <NativeSelectOption value="">Select department</NativeSelectOption>
      <NativeSelectOptGroup label="Engineering">
        <NativeSelectOption value="frontend">Frontend</NativeSelectOption>
        <NativeSelectOption value="backend">Backend</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Sales">
        <NativeSelectOption value="sales-rep">Sales Rep</NativeSelectOption>
        <NativeSelectOption value="account-manager">Account Manager</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
}

/** Light and dark side by side. */
export const LightAndDark: Story = {
  render: () => (
    <div className="flex gap-6">
      {(["light", "dark"] as const).map((mode) => (
        <div key={mode} className={`${mode} rounded-xl bg-background p-6`}>
          <NativeSelect className="w-55">
            <Options />
          </NativeSelect>
        </div>
      ))}
    </div>
  ),
}
