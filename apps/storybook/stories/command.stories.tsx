import type { Meta, StoryObj } from "@storybook/react-vite"
import { Calculator, Calendar, CreditCard, Settings, Smile, User } from "lucide-react"

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "../../../registry/base/command/command"
import { figmaUrl } from "./grid"

// shadcn's command-demo, as on the Figma Commands page.
function Items() {
  return (
    <CommandList>
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandGroup heading="Suggestions">
        <CommandItem>
          <Calendar />
          <span>Calendar</span>
        </CommandItem>
        <CommandItem>
          <Smile />
          <span>Search Emoji</span>
        </CommandItem>
        <CommandItem disabled>
          <Calculator />
          <span>Calculator</span>
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Settings">
        <CommandItem>
          <User />
          <span>Profile</span>
          <CommandShortcut>⌘P</CommandShortcut>
        </CommandItem>
        <CommandItem>
          <CreditCard />
          <span>Billing</span>
          <CommandShortcut>⌘B</CommandShortcut>
        </CommandItem>
        <CommandItem>
          <Settings />
          <span>Settings</span>
          <CommandShortcut>⌘S</CommandShortcut>
        </CommandItem>
      </CommandGroup>
    </CommandList>
  )
}

function Example() {
  return (
    // The line sits inside the edge, like Figma's inside stroke (shadcn's example uses `border`).
    <Command className="max-w-sm ring-1 ring-inset ring-border">
      <CommandInput placeholder="Type a command or search..." />
      <Items />
    </Command>
  )
}

const meta = {
  title: "Components/Command",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2458:2123") },
    docs: {
      description: {
        component: `The Command from the Figma kit (Commands page: Command 2458:2123, Command.Item 2458:1871, Command.Input 2458:1825, Command.Group 2458:1875, Command.Separator 2458:1872, Command.Empty 2458:1873) as shadcn's Command (cmdk) with Wright tokens. A 32 search field on border-secondary at 30%, 32 tall items in 3. Label/Small with a background-tertiary selection, 3. Label/X Small group headings in content-secondary, shortcuts, and separators that run edge to edge. Inline it is 384 wide (\`max-w-sm\`); \`CommandDialog\` puts it in the Wright Dialog (448). Install with \`npx shadcn add kaungu/Wright/command\`. [Open in Figma](${figmaUrl("2458:2123")})\n\nType to filter, and use the arrow keys to move the selection.`,
      },
    },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Figma's Context Inline: shadcn's example. Type to filter, arrow keys to move. */
export const Playground: Story = {
  render: () => (
    <div className="flex justify-center pt-8">
      <Example />
    </div>
  ),
}

/** Figma's Context Dialog: `CommandDialog`, open. Items get radius-lg here, as in Figma. */
export const Dialog: Story = {
  render: () => (
    <CommandDialog open>
      <Command>
        <CommandInput placeholder="Type a command or search..." />
        <Items />
      </Command>
    </CommandDialog>
  ),
}

/** Command.Empty: a search with no results. */
export const Empty: Story = {
  render: () => (
    <div className="flex justify-center pt-8">
      <Command className="max-w-sm ring-1 ring-inset ring-border">
        <CommandInput placeholder="Type a command or search..." value="zzz" />
        <Items />
      </Command>
    </div>
  ),
}
