import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "../../../registry/wright/context-menu/context-menu"
import { figmaUrl } from "./grid"

// shadcn's context-menu-demo, as on the Figma Context menus page.
function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="text-paragraph-sm text-foreground flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed border-border">
        <span className="hidden pointer-fine:inline-block">Right click here</span>
        <span className="hidden pointer-coarse:inline-block">Long press here</span>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuGroup>
          <ContextMenuItem>
            Back
            <ContextMenuShortcut>⌘[</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem disabled>
            Forward
            <ContextMenuShortcut>⌘]</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>
            Reload
            <ContextMenuShortcut>⌘R</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>More Tools</ContextMenuSubTrigger>
            <ContextMenuSubContent className="w-44">
              <ContextMenuGroup>
                <ContextMenuItem>Save Page...</ContextMenuItem>
                <ContextMenuItem>Create Shortcut...</ContextMenuItem>
                <ContextMenuItem>Name Window...</ContextMenuItem>
              </ContextMenuGroup>
              <ContextMenuSeparator />
              <ContextMenuGroup>
                <ContextMenuItem>Developer Tools</ContextMenuItem>
              </ContextMenuGroup>
              <ContextMenuSeparator />
              <ContextMenuGroup>
                <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuCheckboxItem checked>Show Bookmarks</ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem checked={false}>Show Full URLs</ContextMenuCheckboxItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuRadioGroup value="pedro">
            <ContextMenuLabel>People</ContextMenuLabel>
            <ContextMenuRadioItem value="pedro">Pedro Duarte</ContextMenuRadioItem>
            <ContextMenuRadioItem value="colm">Colm Tuite</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
}

const meta = {
  title: "Components/Context menu",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2467:1872") },
    docs: {
      description: {
        component: `The Context menu from the Figma kit (Context menus page: ContextMenu.Trigger 2467:1851, ContextMenu.Content 2467:1872) as shadcn's Base UI Context Menu, built from the same Menu parts as the Dropdown menu: 40 tall items in 3. Label/Small, 32 tall checkbox and radio items with the check or dot first, a 3. Label/Small group label, shortcuts and a submenu. It opens where you right-click (or long-press on touch). Install with \`npx shadcn add kaungu/Wright/context-menu\`. [Open in Figma](${figmaUrl("2467:1872")})\n\nMenus open in a layer above the page, so check them with the Theme switch on **Light** or **Dark**.`,
      },
    },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** shadcn's example: right-click the dashed area (long-press on a touch screen). */
export const Playground: Story = {
  render: () => (
    <div className="flex min-h-[32rem] items-start justify-center pt-8">
      <Example />
    </div>
  ),
}
