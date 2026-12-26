import type { Meta, StoryObj } from "@storybook/react-vite"

import { FancyButton } from "@/fancy-button/fancy-button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/drawer/drawer"

import { figmaUrl } from "./grid"

type Direction = "down" | "up" | "left" | "right"
type Args = { open?: boolean; direction: Direction; showSwipeHandle: boolean; showHeader: boolean; showFooter: boolean }

function Example({ open, direction, showSwipeHandle, showHeader, showFooter }: Args) {
  return (
    <Drawer open={open} swipeDirection={direction} showSwipeHandle={showSwipeHandle}>
      <DrawerTrigger render={<FancyButton variant="outline" />}>Open Drawer</DrawerTrigger>
      <DrawerContent>
        {showHeader && (
          <DrawerHeader>
            <DrawerTitle>Pick a delivery time</DrawerTitle>
            <DrawerDescription>We&apos;ll prepare your order as soon as possible.</DrawerDescription>
          </DrawerHeader>
        )}
        <div className="flex-1 px-4">
          <div className="h-80 rounded-md bg-muted" />
        </div>
        {showFooter && (
          <DrawerFooter>
            <FancyButton>Confirm</FancyButton>
            <DrawerClose render={<FancyButton variant="outline" />}>Cancel</DrawerClose>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  )
}

const meta = {
  title: "Components/Drawer",
  component: Example,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: figmaUrl("2472:1966") },
    docs: {
      description: {
        component: `The Drawer from the Figma kit (Drawers page: Drawer.Content 2472:1966, Header 2472:1865, Title 2472:1851, Description 2472:1853): shadcn's Base UI Drawer with Wright tokens. Same overlay as Dialog. The panel is background-elevated with radius-xl and a border-opaque line on the edge that meets the screen; header, body and footer sit 16 apart; Label/Small title and Paragraph/Small description; footer buttons stack full width. **The swipe handle is on by default and only shows on touch screens** (phones, tablets): with a mouse or trackpad it is hidden (Ryan, 14 Dec), so open this story in a touch emulator or on a phone to see it. Install with \`npx shadcn add kaungu/Wright/drawer\`. [Open in Figma](${figmaUrl("2472:1966")})`,
      },
    },
  },
  args: { open: false, direction: "down", showSwipeHandle: true, showHeader: true, showFooter: true },
  argTypes: {
    open: { control: "boolean", description: "Keep it open. Off: click the button" },
    direction: { control: "inline-radio", options: ["down", "up", "left", "right"], description: "Figma Direction (swipeDirection)" },
    showSwipeHandle: { control: "boolean", description: "Figma Show swipe handle (touch screens only)" },
    showHeader: { control: "boolean", description: "Figma Show header" },
    showFooter: { control: "boolean", description: "Figma Show footer" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

const frame = (args: Args) => (
  <div className="flex min-h-[40rem] items-start justify-center pt-8">
    <Example {...args} />
  </div>
)

export const Playground: Story = { render: (args) => frame({ ...args, open: args.open || undefined }) }

/** Figma Direction Down, the phone drawer. */
export const Down: Story = { args: { open: true }, render: frame }

/** Figma Direction Right: 384 wide from 640px up. */
export const Right: Story = { args: { open: true, direction: "right" }, render: frame }
