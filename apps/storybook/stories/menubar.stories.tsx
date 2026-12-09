import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "../../../registry/base/menubar/menubar"
import { figmaUrl } from "./grid"

function Example({ open }: { open?: boolean }) {
  return (
    <Menubar>
      <MenubarMenu open={open}>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New tab <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            New window <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled>New incognito window</MenubarItem>
          <MenubarSeparator />
          <MenubarCheckboxItem checked>Show bookmarks</MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem variant="destructive">Close window</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Reload</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}

const meta = {
  title: "Components/Menubar",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2233:1302") },
    docs: {
      description: {
        component: `The Menubar from the Figma kit (Menubars page: Menubar 2233:1302, Menubar.Trigger 2233:1188, Menubar.Content 2233:1197): shadcn's Base UI Menubar with Wright tokens. Its menus reuse the Dropdown menu parts, so install both with \`npx shadcn add kaungu/Wright/menubar\` (dropdown-menu comes with it). [Open in Figma](${figmaUrl("2233:1302")})\n\nMenus open in a layer above the page, so check them with the Theme switch on **Light** or **Dark**.`,
      },
    },
  },
  argTypes: { open: { control: "boolean", description: "Keep File open. Off: click a trigger" } },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Click a trigger, or keep File open with the `open` control. */
export const Playground: Story = {
  args: { open: false },
  render: (args) => (
    <div className="flex min-h-80 items-start justify-center pt-8">
      <Example open={args.open || undefined} />
    </div>
  ),
}

/** The File menu open, as Figma's State=open. */
export const Open: Story = {
  render: () => (
    <div className="flex min-h-80 items-start justify-center pt-8">
      <Example open />
    </div>
  ),
}
