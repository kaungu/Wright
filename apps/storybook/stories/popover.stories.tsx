import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { FancyButton } from "@/fancy-button/fancy-button"

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../../../registry/base/popover/popover"
import { figmaUrl } from "./grid"

function Example({ open }: { open?: boolean }) {
  return (
    <Popover open={open}>
      <PopoverTrigger render={<FancyButton variant="outline" />}>Open popover</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
        </PopoverHeader>
        <FancyButton>Apply</FancyButton>
      </PopoverContent>
    </Popover>
  )
}

const meta = {
  title: "Components/Popover",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2210:1320") },
    docs: {
      description: {
        component: `The Popover from the Figma kit (Popovers page: Popover.Popup 2210:1320, Header 2210:1315, Title 2210:1311, Description 2210:1313): shadcn's Base UI Popover with Wright tokens. 288 wide, padding 16, gap 16, radius-md, Shadow/MD; the title is 3. Label/Small and the description 4. Paragraph/Small. Install with \`npx shadcn add kaungu/Wright/popover\`. [Open in Figma](${figmaUrl("2210:1320")})\n\nPopovers open in a layer above the page, so check them with the Theme switch on **Light** or **Dark**.`,
      },
    },
  },
  argTypes: { open: { control: "boolean", description: "Keep it open. Off: click the button" } },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Click the button, or keep it open with the `open` control. */
export const Playground: Story = {
  args: { open: false },
  render: (args) => (
    <div className="flex min-h-72 items-start justify-center pt-8">
      <Example open={args.open || undefined} />
    </div>
  ),
}

function AnchoredExample() {
  const bar = React.useRef<HTMLDivElement>(null)
  return (
    <div ref={bar} className="flex w-96 items-center justify-between rounded-lg border border-border bg-background p-2 pl-4">
      <span className="text-label-sm">Invoices</span>
      <Popover open>
        <PopoverTrigger render={<FancyButton variant="outline" size="xs" />}>View totals</PopoverTrigger>
        <PopoverContent anchor={bar} align="start" sideOffset={8}>
          <PopoverHeader>
            <PopoverTitle>This month</PopoverTitle>
            <PopoverDescription>Lined up with the bar, not with the button.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </div>
  )
}

/** Wright addition, not in shadcn: `anchor` places the popup against another element, here the whole bar. The button still opens it. */
export const AnchoredToAnotherElement: Story = {
  render: () => (
    <div className="flex min-h-72 items-start justify-center pt-8">
      <AnchoredExample />
    </div>
  ),
}

/** Open, with the header, title and description. */
export const Open: Story = {
  render: () => (
    <div className="flex min-h-72 items-start justify-center pt-8">
      <Example open />
    </div>
  ),
}
