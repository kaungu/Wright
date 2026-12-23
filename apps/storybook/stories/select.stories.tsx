import type { Meta, StoryObj } from "@storybook/react-vite"
import { AppleIcon } from "lucide-react"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "../../../registry/wright/select/select"
import { Grid, figmaUrl } from "./grid"

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
  { label: "Grapes", value: "grapes" },
  { label: "Pineapple", value: "pineapple" },
]
const variants = ["outline", "ghost"] as const
const sizes = ["default", "sm", "xs"] as const
const states = ["Default", "Filled", "Focus", "Disabled", "Invalid"] as const
const pseudo = { focusVisible: '[data-force="focus"] [data-slot="select-trigger"]' }

function Example({
  variant = "outline",
  size,
  open,
  defaultValue,
  disabled,
  invalid,
}: {
  variant?: (typeof variants)[number]
  size?: (typeof sizes)[number]
  open?: boolean
  defaultValue?: string
  disabled?: boolean
  invalid?: boolean
}) {
  return (
    <Select items={fruits} open={open} defaultValue={defaultValue} disabled={disabled}>
      <SelectTrigger variant={variant} size={size} aria-invalid={invalid || undefined} className={variant === "outline" ? "w-56" : undefined}>
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          {fruits.map((f) => (
            <SelectItem key={f.value} value={f.value} disabled={f.value === "pineapple"}>
              {f.label}
            </SelectItem>
          ))}
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Other</SelectLabel>
          <SelectItem value="none">None</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

const meta = {
  title: "Components/Select",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("117:22") },
    docs: {
      description: {
        component: `The Select from the Figma kit (Select page: Select.Trigger 117:22, Select.Item 117:47, Select.Popup 117:48, Select.GroupLabel 590:371, Select.Separator 590:373): shadcn's Base UI Select in Wright's look. The trigger is outline (the Input look) or ghost, Figma's Variant, in three sizes: default (36), sm (32, from shadcn) and xs (28, Figma's X Small, a Wright addition); items are 32 tall with Paragraph/Small and a check on the right. Install with \`npx shadcn add kaungu/Wright/select\`. [Open in Figma](${figmaUrl("117:22")})\n\nThe popup opens in a layer above the page, so check it with the Theme switch on **Light** or **Dark**.`,
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: variants },
    size: { control: "inline-radio", options: sizes },
    open: { control: "boolean", description: "Keep it open. Off: click the trigger" },
    disabled: { control: "boolean" },
    invalid: { control: "boolean" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Click the trigger, or keep it open with the `open` control. */
export const Playground: Story = {
  args: { variant: "outline", size: "default", open: false, disabled: false, invalid: false },
  render: (args) => (
    <div className="flex min-h-80 items-start justify-center pt-8">
      <Example {...args} open={args.open || undefined} />
    </div>
  ),
}

/** Both trigger variants in every state, like the Figma grid. Focus is forced with the pseudo-states addon; open looks the same as focus on outline. */
export const TriggerStates: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Variant"
      rows={variants}
      columnLabel="State"
      columns={states}
      force={(state) => (state === "Focus" ? "focus" : undefined)}
      cell={(variant, state) => (
        <Example
          variant={variant}
          defaultValue={state === "Filled" ? "blueberry" : undefined}
          disabled={state === "Disabled"}
          invalid={state === "Invalid"}
        />
      )}
    />
  ),
}

/** Both trigger variants in the three sizes. xs is 28 tall with a 4px gap and a 12px chevron; the text stays Paragraph/Small. */
export const Sizes: Story = {
  render: () => (
    <Grid
      rowLabel="Variant"
      rows={variants}
      columnLabel="Size"
      columns={sizes}
      cell={(variant, size) => <Example variant={variant} size={size} defaultValue="blueberry" />}
    />
  ),
}

/** Open, with a group label, a selected item, a disabled item and a separator. */
export const Open: Story = {
  render: () => (
    <div className="flex min-h-[28rem] items-start justify-center pt-48">
      <Example open defaultValue="blueberry" />
    </div>
  ),
}

/** An item with an icon and a description, Figma's Icon start and Description options. */
export const ItemWithIconAndDescription: Story = {
  render: () => (
    <div className="flex min-h-64 items-start justify-center pt-8">
      <Select items={fruits} open defaultValue="apple">
        <SelectTrigger className="w-64">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">
            <AppleIcon />
            <span className="flex flex-col">
              <span>Apple</span>
              <span className="text-paragraph-xs text-muted-foreground">Crisp and sweet</span>
            </span>
          </SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}
