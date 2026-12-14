import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxValue,
  useComboboxAnchor,
} from "../../../registry/base/combobox/combobox"
import { figmaUrl } from "./grid"

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"]

const timezones = [
  { value: "Americas", items: ["(GMT-5) New York", "(GMT-8) Los Angeles", "(GMT-6) Chicago"] },
  { value: "Europe", items: ["(GMT+0) London", "(GMT+1) Paris", "(GMT+1) Berlin"] },
  { value: "Africa", items: ["(GMT+3) Nairobi", "(GMT+1) Lagos", "(GMT+2) Cairo"] },
]

type Args = { open?: boolean; disabled?: boolean; invalid?: boolean; showClear?: boolean }

// shadcn's combobox-basic, as on the Figma Comboboxes page.
function Example({ open, disabled, invalid, showClear }: Args) {
  return (
    <Combobox items={frameworks} open={open} disabled={disabled} defaultValue={showClear ? "Next.js" : undefined}>
      <ComboboxInput
        className="w-64"
        placeholder="Select a framework"
        disabled={disabled}
        aria-invalid={invalid || undefined}
        showClear={showClear}
      />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

const meta = {
  title: "Components/Combobox",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2473:1976") },
    docs: {
      description: {
        component: `The Combobox from the Figma kit (Comboboxes page: Combobox.Input 2473:1956, Combobox.Item 2473:1969, Combobox.Content 2473:1976, Combobox.Label 2473:1972, Combobox.Separator 2473:1974, Combobox.Empty 2473:1970, Combobox.Chips 2473:2007, Combobox.Chip 2473:2000) as shadcn's Base UI Combobox with Wright tokens. The input is the Wright Input Group with a 24 ghost trigger; the popup is 28 wider than the input, background-elevated with a border-opaque line and Shadow/MD; items are 32 tall in 3. Label/Small. Multiple selection shows 24 chips in the field. Install with \`npx shadcn add kaungu/Wright/combobox\`. [Open in Figma](${figmaUrl("2473:1976")})\n\nThe popup opens in a layer above the page, so check it with the Theme switch on **Light** or **Dark**.`,
      },
    },
  },
  argTypes: {
    open: { control: "boolean", description: "Keep it open. Off: click the field" },
    disabled: { control: "boolean" },
    invalid: { control: "boolean", description: "aria-invalid on the input" },
    showClear: { control: "boolean", description: "Show the clear button (needs a value)" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** shadcn's example. Click the field or type to filter. */
export const Playground: Story = {
  args: { open: false, disabled: false, invalid: false, showClear: false },
  render: (args) => (
    <div className="flex min-h-[20rem] items-start justify-center pt-8">
      <Example {...args} open={args.open || undefined} />
    </div>
  ),
}

/** Figma's Combobox.Content, open, with the first item highlighted. */
export const Open: Story = {
  render: () => (
    <div className="flex min-h-[20rem] items-start justify-center pt-8">
      <Example open />
    </div>
  ),
}

/** Figma's Combobox.Input states: default, disabled, invalid, and with the clear button. */
export const InputStates: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-4 pt-8">
      <Example />
      <Example disabled />
      <Example invalid />
      <Example showClear />
    </div>
  ),
}

/** shadcn's groups example: group labels and separators. */
export const Groups: Story = {
  render: () => (
    <div className="flex min-h-[28rem] items-start justify-center pt-8">
      <Combobox items={timezones} open>
        <ComboboxInput className="w-64" placeholder="Select a timezone" />
        <ComboboxContent>
          <ComboboxEmpty>No timezones found.</ComboboxEmpty>
          <ComboboxList>
            {(group: (typeof timezones)[number], index: number) => (
              <ComboboxGroup key={group.value} items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(item: string) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
                {index < timezones.length - 1 && <ComboboxSeparator />}
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  ),
}

function Multiple() {
  const anchor = useComboboxAnchor()
  return (
    <Combobox multiple autoHighlight items={frameworks} defaultValue={[frameworks[0], frameworks[1]]}>
      <ComboboxChips ref={anchor} className="w-80">
        <ComboboxValue>
          {(values: string[]) => (
            <React.Fragment>
              {values.map((value) => (
                <ComboboxChip key={value}>{value}</ComboboxChip>
              ))}
              <ComboboxChipsInput placeholder="Add framework" />
            </React.Fragment>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

/** Figma's Combobox.Chips: multiple selection with 24 chips (shadcn's multiple example). */
export const Chips: Story = {
  render: () => (
    <div className="flex min-h-[20rem] items-start justify-center pt-8">
      <Multiple />
    </div>
  ),
}
