import type { Meta, StoryObj } from "@storybook/react-vite"
import { BookOpenIcon } from "lucide-react"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../../../registry/base/navigation-menu/navigation-menu"
import { Grid, figmaUrl } from "./grid"

const triggerStates = ["Default", "Hover", "Focus", "Disabled"] as const
const linkStates = ["Default", "Hover", "Focus", "Active"] as const
const layouts = ["Text", "Icon"] as const
const pseudo = {
  hover: ['[data-force="hover"] [data-slot="navigation-menu-trigger"]', '[data-force="hover"] [data-slot="navigation-menu-link"]'],
  focusVisible: ['[data-force="focus"] [data-slot="navigation-menu-trigger"]', '[data-force="focus"] [data-slot="navigation-menu-link"]'],
}

const components = [
  { title: "Alert", description: "A callout for a message that needs attention." },
  { title: "Hover card", description: "Preview content behind a link." },
  { title: "Progress", description: "Shows how far a task has come." },
  { title: "Tooltip", description: "A label that appears on hover or focus." },
]

function Example({ value }: { value?: string | null }) {
  return (
    <NavigationMenu value={value}>
      <NavigationMenuList>
        <NavigationMenuItem value="getting-started">
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-96 gap-1">
              <li>
                <NavigationMenuLink href="#">
                  <div className="flex flex-col gap-1">
                    <span>Introduction</span>
                    <p className="text-paragraph-sm text-muted-foreground">Wright on shadcn and Base UI.</p>
                  </div>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#">
                  <div className="flex flex-col gap-1">
                    <span>Installation</span>
                    <p className="text-paragraph-sm text-muted-foreground">Add Wright items with the shadcn CLI.</p>
                  </div>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="components">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[32rem] grid-cols-2 gap-1">
              {components.map((c) => (
                <li key={c.title}>
                  <NavigationMenuLink href="#">
                    <div className="flex flex-col gap-1">
                      <span>{c.title}</span>
                      <p className="text-paragraph-sm text-muted-foreground">{c.description}</p>
                    </div>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#">Docs</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

const meta = {
  title: "Components/Navigation menu",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2230:1322") },
    docs: {
      description: {
        component: `The Navigation menu from the Figma kit (Navigation menus page: NavigationMenu 2230:1322, Trigger 2230:1202, Link 2230:1247, Popup 2230:1256): shadcn's Base UI Navigation Menu with Wright tokens. Triggers are 36 tall with 3. Label/Small; an open trigger is background-secondary; the panel is background-elevated with radius-lg, Shadow/SM and a 1px border ring. Install with \`npx shadcn add kaungu/Wright/navigation-menu\`. [Open in Figma](${figmaUrl("2230:1322")})\n\nThe panel opens in a layer above the page, so check it with the Theme switch on **Light** or **Dark**.`,
      },
    },
  },
  argTypes: {
    value: { control: "inline-radio", options: [null, "getting-started", "components"], description: "Open panel. None: hover a trigger" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Hover a trigger, or pick an open panel with the `value` control. */
export const Playground: Story = {
  args: { value: null },
  render: (args) => (
    <div className="flex min-h-80 items-start justify-center pt-8">
      <Example value={args.value ?? undefined} />
    </div>
  ),
}

/** The Components panel open, as Figma's NavigationMenu example. */
export const Open: Story = {
  render: () => (
    <div className="flex min-h-80 items-start justify-center pt-8">
      <Example value="components" />
    </div>
  ),
}

/** Trigger states, like the Figma grid. Hover and focus are forced with the pseudo-states addon. */
export const TriggerStates: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Trigger"
      rows={["Trigger"] as const}
      columnLabel="State"
      columns={triggerStates}
      force={(state) => (state === "Hover" ? "hover" : state === "Focus" ? "focus" : undefined)}
      cell={(_, state) => (
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger disabled={state === "Disabled"}>Components</NavigationMenuTrigger>
              <NavigationMenuContent />
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      )}
    />
  ),
}

/** Link layouts and states, like the Figma grid. Active is the current page (`active`). */
export const LinkStates: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Layout"
      rows={layouts}
      columnLabel="State"
      columns={linkStates}
      force={(state) => (state === "Hover" ? "hover" : state === "Focus" ? "focus" : undefined)}
      cell={(layout, state) => (
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink href="#" active={state === "Active"}>
                {layout === "Icon" && <BookOpenIcon />}
                Documentation
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      )}
    />
  ),
}
