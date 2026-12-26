import type { Meta, StoryObj } from "@storybook/react-vite"
import type { ReactNode } from "react"

import { FancyButton } from "@/fancy-button/fancy-button"

import { Kbd, KbdGroup } from "../../../registry/base/kbd/kbd"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../../registry/base/tooltip/tooltip"
import { Grid, figmaUrl } from "./grid"

const sides = ["top", "right", "bottom", "left"] as const
const shortcuts = ["Off", "One key", "Combo"] as const
type Shortcut = (typeof shortcuts)[number]

function Keys({ shortcut }: { shortcut: Shortcut }) {
  if (shortcut === "One key") return <Kbd>S</Kbd>
  if (shortcut === "Combo")
    return (
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    )
  return null
}

function Example({
  open,
  side = "top",
  shortcut = "Off",
  label = "Save changes",
  trigger = "Hover me",
}: {
  open?: boolean
  side?: (typeof sides)[number]
  shortcut?: Shortcut
  label?: ReactNode
  trigger?: string
}) {
  return (
    <TooltipProvider>
      <Tooltip open={open}>
        <TooltipTrigger render={<FancyButton variant="outline" />}>{trigger}</TooltipTrigger>
        <TooltipContent side={side}>
          {label}
          {shortcut !== "Off" && " "}
          <Keys shortcut={shortcut} />
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

const meta = {
  title: "Components/Tooltip",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("177:20") },
    docs: {
      description: {
        component: `The Tooltip from the Figma kit (Tooltips page, Tooltip.Popup set 177:20): shadcn's Base UI Tooltip with Wright tokens. A Kbd or KbdGroup after the label is Figma's Shortcut property. Install with \`npx shadcn add kaungu/Wright/tooltip kaungu/Wright/kbd\`. [Open in Figma](${figmaUrl("177:20")})\n\nTooltips open in a layer above the page, so check them with the Theme switch on **Light** or **Dark** (in Light + dark they open in light).`,
      },
    },
  },
  argTypes: {
    side: { control: "inline-radio", options: sides },
    shortcut: { control: "inline-radio", options: shortcuts },
    label: { control: "text" },
    trigger: { control: "text" },
    open: { control: "boolean", description: "Keep it open. Off: hover or focus the button" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Hover or focus the button, or keep it open with the `open` control. */
export const Playground: Story = {
  args: { side: "top", shortcut: "Combo", label: "Search", trigger: "Hover me", open: false },
  render: (args) => (
    <div className="flex min-h-40 items-center justify-center">
      <Example {...args} open={args.open || undefined} />
    </div>
  ),
}

/** Every side, without a shortcut, with one key and with a combo, all open. */
export const SidesAndShortcuts: Story = {
  render: () => (
    <Grid
      rowLabel="Side"
      rows={sides}
      columnLabel="Shortcut"
      columns={shortcuts}
      cell={(side, shortcut) => (
        <div className="flex h-32 w-72 items-center justify-center">
          <Example open side={side} shortcut={shortcut} trigger="Trigger" />
        </div>
      )}
    />
  ),
}

/** shadcn's own Tooltip with Kbd example, as the docs show it. */
export const ShadcnExample: Story = {
  render: () => (
    <div className="flex min-h-40 items-center justify-center gap-4">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger render={<FancyButton variant="outline" aria-keyshortcuts="Meta+S" />}>Save</TooltipTrigger>
          <TooltipContent>
            Save Changes <Kbd>S</Kbd>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<FancyButton variant="outline" aria-keyshortcuts="Control+P" />}>Print</TooltipTrigger>
          <TooltipContent>
            Print Document{" "}
            <KbdGroup>
              <Kbd>Ctrl</Kbd>
              <Kbd>P</Kbd>
            </KbdGroup>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  ),
}
