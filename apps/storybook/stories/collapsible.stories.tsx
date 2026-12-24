import type { Meta, StoryObj } from "@storybook/react-vite"
import { ChevronsUpDownIcon } from "lucide-react"

import { FancyButton } from "@/fancy-button/fancy-button"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../../registry/base/collapsible/collapsible"
import { figmaUrl } from "./grid"

type Args = { open?: boolean; showPeek: boolean }

function Row({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col rounded-md border border-border px-4 py-2">
      <p className="text-label-sm text-foreground">{title}</p>
      <p className="text-paragraph-sm text-muted-foreground">{text}</p>
    </div>
  )
}

/** shadcn's docs example, as Figma's Collapsible: Order #4189. */
function Example({ open, showPeek }: Args) {
  return (
    <Collapsible open={open} className="flex w-88 flex-col gap-2">
      <div className="flex items-center justify-between gap-4 px-4">
        <h4 className="text-label-sm-strong text-foreground">Order #4189</h4>
        <CollapsibleTrigger render={<FancyButton variant="ghost" size="icon-sm" />}>
          <ChevronsUpDownIcon />
          <span className="sr-only">Toggle details</span>
        </CollapsibleTrigger>
      </div>
      {showPeek && (
        <div className="flex items-center justify-between rounded-md border border-border px-4 py-2">
          <span className="text-paragraph-sm text-muted-foreground">Status</span>
          <span className="text-label-sm text-foreground">Shipped</span>
        </div>
      )}
      <CollapsibleContent className="flex flex-col gap-2">
        <Row title="Shipping address" text="100 Market St, San Francisco" />
        <Row title="Items" text="2x Studio Headphones" />
      </CollapsibleContent>
    </Collapsible>
  )
}

const meta = {
  title: "Components/Collapsible",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2463:1888") },
    docs: {
      description: {
        component: `The Collapsible from the Figma kit (Collapsibles page, Collapsible 2463:1888, State Closed | Open): shadcn's Base UI Collapsible, which is behaviour only. The look is the docs example built from Wright parts: a Label Strong/Small title with a ghost 36 icon Button as the trigger, a Peek row that stays visible, and bordered rows 8 apart in the content. Install with \`npx shadcn add kaungu/Wright/collapsible\`. [Open in Figma](${figmaUrl("2463:1888")})`,
      },
    },
  },
  args: { open: undefined, showPeek: true },
  argTypes: {
    open: { control: "boolean", description: "Figma State: Open. Leave unset to toggle with the button" },
    showPeek: { control: "boolean", description: "Figma Show peek" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Click the chevrons to open and close it. */
export const Playground: Story = {}

/** Figma's two States side by side. */
export const States: Story = {
  render: (args) => (
    <div className="flex items-start gap-12">
      {([false, true] as const).map((open) => (
        <div key={String(open)} className="flex flex-col gap-4">
          <p className="text-label-sm-strong text-foreground">{open ? "Open" : "Closed"}</p>
          <Example {...args} open={open} />
        </div>
      ))}
    </div>
  ),
}
