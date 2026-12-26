import type { Meta, StoryObj } from "@storybook/react-vite"
import { CircleFadingPlusIcon, Trash2Icon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/alert-dialog/alert-dialog"
import { FancyButton } from "@/fancy-button/fancy-button"

import { figmaUrl } from "./grid"

type Args = {
  open?: boolean
  size: "default" | "sm"
  media: "none" | "default" | "destructive"
}

function Example({ open, size, media }: Args) {
  const destructive = media === "destructive"
  return (
    <AlertDialog open={open}>
      <AlertDialogTrigger render={<FancyButton variant={destructive ? "destructive" : "outline"} />}>
        {destructive ? "Delete Chat" : "Show Dialog"}
      </AlertDialogTrigger>
      <AlertDialogContent size={size}>
        <AlertDialogHeader>
          {media !== "none" && (
            <AlertDialogMedia variant={destructive ? "destructive" : "default"}>
              {destructive ? <Trash2Icon /> : <CircleFadingPlusIcon />}
            </AlertDialogMedia>
          )}
          <AlertDialogTitle>{destructive ? "Delete chat?" : "Are you absolutely sure?"}</AlertDialogTitle>
          <AlertDialogDescription>
            {destructive ? (
              <>
                This will permanently delete this chat conversation. View <a href="#">Settings</a> delete any
                memories saved during this chat.
              </>
            ) : (
              "This action cannot be undone. This will permanently delete your account from our servers."
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant={destructive ? "destructive" : "default"}>
            {destructive ? "Delete" : "Continue"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

const meta = {
  title: "Components/Alert Dialog",
  component: Example,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: figmaUrl("2445:1941") },
    docs: {
      description: {
        component: `The Alert dialog from the Figma kit (Alert dialogs page: AlertDialog.Content 2445:1941, Header 2445:1854, Media 2445:1835, Title 2445:1825, Description 2445:1827): shadcn's Base UI Alert Dialog with Wright tokens. Same overlay as Dialog. The popup is background-elevated with a border-opaque border, radius-xl, padding and gap 24: 512 wide from 640px up at the default size with the header to the left, and 320 wide and centred on phones or at \`size="sm"\`, where the footer buttons share a row. Figma's Media Variant is a prop: \`variant="destructive"\` is the Menu/destructive-highlight tile with a content-negative icon. Install with \`npx shadcn add kaungu/Wright/alert-dialog\`. [Open in Figma](${figmaUrl("2445:1941")})\n\nAlert dialogs open in a layer above the page, so check them with the Theme switch on **Light** or **Dark**. Use the viewport menu for Figma's Mobile breakpoint.`,
      },
    },
  },
  args: { open: false, size: "default", media: "none" },
  argTypes: {
    open: { control: "boolean", description: "Keep it open. Off: click the button" },
    size: { control: "inline-radio", options: ["default", "sm"], description: "Figma Size" },
    media: {
      control: "inline-radio",
      options: ["none", "default", "destructive"],
      description: "Figma AlertDialog.Header › Show media, and AlertDialog.Media Variant",
    },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

const frame = (args: Args) => (
  <div className="flex min-h-[32rem] items-start justify-center pt-8">
    <Example {...args} />
  </div>
)

/** Click the button, or keep it open with the `open` control. */
export const Playground: Story = { render: (args) => frame({ ...args, open: args.open || undefined }) }

/** Figma Size Default, Breakpoint Desktop. */
export const Open: Story = { args: { open: true }, render: frame }

/** With media: the icon sits left of the title at the default size. */
export const WithMedia: Story = { args: { open: true, media: "default" }, render: frame }

/** Figma Size Small: centred, buttons share a row. */
export const Small: Story = { args: { open: true, size: "sm", media: "default" }, render: frame }

/** shadcn's destructive example with Figma's Destructive media. */
export const Destructive: Story = { args: { open: true, size: "sm", media: "destructive" }, render: frame }
