import type { Meta, StoryObj } from "@storybook/react-vite"

import { FancyButton } from "@/fancy-button/fancy-button"

import { Input } from "../../../registry/base/input/input"
import { Label } from "../../../registry/base/label/label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../../../registry/base/sheet/sheet"
import { figmaUrl } from "./grid"

type Side = "right" | "left" | "top" | "bottom"
type Args = { open?: boolean; side: Side; showCloseButton: boolean; showFooter: boolean }

/** shadcn's docs example, as Figma's Sheet.Content: edit profile. */
function Example({ open, side, showCloseButton, showFooter }: Args) {
  return (
    <Sheet open={open}>
      <SheetTrigger render={<FancyButton variant="outline" />}>Open</SheetTrigger>
      <SheetContent side={side} showCloseButton={showCloseButton}>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>Make changes to your profile here. Click save when you&apos;re done.</SheetDescription>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="grid gap-3">
            <Label htmlFor="sheet-name">Name</Label>
            <Input id="sheet-name" defaultValue="Pedro Duarte" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="sheet-username">Username</Label>
            <Input id="sheet-username" defaultValue="@peduarte" />
          </div>
        </div>
        {showFooter && (
          <SheetFooter>
            <FancyButton type="submit">Save changes</FancyButton>
            <SheetClose render={<FancyButton variant="outline" />}>Close</SheetClose>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}

const meta = {
  title: "Components/Sheet",
  component: Example,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: figmaUrl("2453:1967") },
    docs: {
      description: {
        component: `The Sheet from the Figma kit (Sheets page: Sheet.Content 2453:1967, Header 2453:1829, Title 2453:1825, Description 2453:1827): shadcn's Base UI Sheet with Wright tokens. Same overlay as Dialog. A background-elevated panel with Shadow/LG and a border-opaque line on its inner edge, 384 wide on the sides from 640px up; a 16-padded header with a Label/Small title and Paragraph/Small description, 6 apart; a footer that stacks full-width buttons; Wright's ghost 36 close button 16 from the corner. Install with \`npx shadcn add kaungu/Wright/sheet\`. [Open in Figma](${figmaUrl("2453:1967")})`,
      },
    },
  },
  args: { open: false, side: "right", showCloseButton: true, showFooter: true },
  argTypes: {
    open: { control: "boolean", description: "Keep it open. Off: click the button" },
    side: { control: "inline-radio", options: ["right", "left", "top", "bottom"], description: "Figma Side" },
    showCloseButton: { control: "boolean", description: "Figma Show close button" },
    showFooter: { control: "boolean", description: "Figma Show footer" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

const frame = (args: Args) => (
  <div className="flex min-h-[45rem] items-start justify-center pt-8">
    <Example {...args} />
  </div>
)

export const Playground: Story = { render: (args) => frame({ ...args, open: args.open || undefined }) }

/** Figma Side Right. */
export const Right: Story = { args: { open: true }, render: frame }

/** Figma Side Bottom. */
export const Bottom: Story = { args: { open: true, side: "bottom" }, render: frame }
