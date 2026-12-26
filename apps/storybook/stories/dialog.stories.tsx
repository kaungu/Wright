import type { Meta, StoryObj } from "@storybook/react-vite"

import { FancyButton } from "@/fancy-button/fancy-button"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../registry/base/dialog/dialog"
import { Input } from "../../../registry/base/input/input"
import { Label } from "../../../registry/base/label/label"
import { figmaUrl } from "./grid"

type Args = { open?: boolean; showCloseButton: boolean; showFooter: boolean }

function Example({ open, showCloseButton, showFooter }: Args) {
  return (
    <Dialog open={open}>
      <DialogTrigger render={<FancyButton variant="outline" />}>Edit profile</DialogTrigger>
      <DialogContent showCloseButton={showCloseButton}>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile here. Click save when you&apos;re done.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <Label htmlFor="dialog-name">Name</Label>
            <Input id="dialog-name" defaultValue="Pedro Duarte" />
          </div>
          <div className="flex flex-col gap-3">
            <Label htmlFor="dialog-username">Username</Label>
            <Input id="dialog-username" defaultValue="@peduarte" />
          </div>
        </div>
        {showFooter && (
          <DialogFooter>
            <DialogClose render={<FancyButton variant="outline" />}>Cancel</DialogClose>
            <FancyButton>Save changes</FancyButton>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}

const meta = {
  title: "Components/Dialog",
  component: Example,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: figmaUrl("2426:2077") },
    docs: {
      description: {
        component: `The Dialog from the Figma kit (Dialogs page: Dialog.Content 2426:2077, Header 2426:1976, Title 2426:1972, Description 2426:1974, Overlay 2426:1981): shadcn's Base UI Dialog with Wright tokens. The overlay is background-overlay (black 10%) with a 4px backdrop blur. The popup is background-elevated with a border-opaque border, radius-xl, padding and gap 24, 448 wide from 640px up and 16 in from the edges below (Figma Mobile, 328 on a 360 phone), where the footer stacks with the main action on top. Install with \`npx shadcn add kaungu/Wright/dialog\`. [Open in Figma](${figmaUrl("2426:2077")})\n\nDialogs open in a layer above the page, so check them with the Theme switch on **Light** or **Dark**. Use the viewport menu for the Mobile layout.`,
      },
    },
  },
  args: { open: false, showCloseButton: true, showFooter: true },
  argTypes: {
    open: { control: "boolean", description: "Keep it open. Off: click the button" },
    showCloseButton: { control: "boolean", description: "Figma Show close button" },
    showFooter: { control: "boolean", description: "Figma Show footer" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Click the button, or keep it open with the `open` control. */
export const Playground: Story = {
  render: (args) => (
    <div className="flex min-h-[32rem] items-start justify-center pt-8">
      <Example {...args} open={args.open || undefined} />
    </div>
  ),
}

/** Open, as Figma's Dialog.Content Desktop over the overlay. */
export const Open: Story = {
  render: (args) => (
    <div className="flex min-h-[32rem] items-start justify-center pt-8">
      <Example {...args} open />
    </div>
  ),
}

/** Without the footer or close button. */
export const Minimal: Story = {
  args: { showCloseButton: false, showFooter: false },
  render: Open.render,
}
