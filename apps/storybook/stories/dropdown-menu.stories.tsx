import type { Meta, StoryObj } from "@storybook/react-vite"
import { CopyIcon, LogOutIcon, SettingsIcon, UserIcon } from "lucide-react"

import { FancyButton } from "@/fancy-button/fancy-button"

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../../../registry/wright/dropdown-menu/dropdown-menu"
import { figmaUrl } from "./grid"

function Example({ open }: { open?: boolean }) {
  return (
    <DropdownMenu open={open}>
      <DropdownMenuTrigger render={<FancyButton variant="outline" />}>Open menu</DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My account</DropdownMenuLabel>
          <DropdownMenuItem>
            <UserIcon />
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <SettingsIcon />
            Settings
            <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <CopyIcon />
              Share
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Email</DropdownMenuItem>
              <DropdownMenuItem>Message</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuItem disabled>Billing</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked>Status bar</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={false}>Activity bar</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value="top">
          <DropdownMenuRadioItem value="top">Panel top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Panel bottom</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <LogOutIcon />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const meta = {
  title: "Components/Dropdown menu",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("119:69") },
    docs: {
      description: {
        component: `The Menu from the Figma kit (Menus page: Menu.Popup 119:69, Menu.Item 119:44, Menu.CheckboxItem 119:64, Menu.RadioItem 2467:1871, Menu.GroupLabel 119:65, Menu.Separator 119:67) as shadcn's Base UI Dropdown Menu with Wright tokens. Items are 40 tall (padding 12, gap 12, 3. Label/Small); checkbox and radio items are 32 tall with 4. Paragraph/Small, the check or the radio dot before the label, as in Figma. Install with \`npx shadcn add kaungu/Wright/dropdown-menu\`. [Open in Figma](${figmaUrl("119:69")})\n\nMenus open in a layer above the page, so check them with the Theme switch on **Light** or **Dark**. Hover an item to see the highlight.`,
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
    <div className="flex min-h-[32rem] items-start justify-center pt-8">
      <Example open={args.open || undefined} />
    </div>
  ),
}

/** Every part open at once: label, items with icons and shortcuts, a submenu, a disabled item, checkbox and radio items, and the destructive item. */
export const AllParts: Story = {
  render: () => (
    <div className="flex min-h-[32rem] items-start justify-center pt-8">
      <Example open />
    </div>
  ),
}
