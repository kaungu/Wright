import type { Meta, StoryObj } from "@storybook/react-vite"
import type { CSSProperties, ReactNode } from "react"
import {
  BookOpenIcon,
  BotIcon,
  ChevronsUpDownIcon,
  FrameIcon,
  InboxIcon,
  MapIcon,
  MoreHorizontalIcon,
  PieChartIcon,
  Settings2Icon,
  SquareTerminalIcon,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "../../../registry/base/sidebar/sidebar"
import { Grid, figmaUrl } from "./grid"

type Variant = "sidebar" | "floating" | "inset"
type Collapsible = "offcanvas" | "icon" | "none"

// Figma's lg button: the logo tile, a label and a description.
function Switcher({ label, description }: { label: string; description: string }) {
  return (
    <SidebarMenuButton size="lg">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
        <SquareTerminalIcon />
      </div>
      <div className="grid flex-1 text-left">
        <span className="truncate text-label-sm">{label}</span>
        <span className="truncate text-label-xs">{description}</span>
      </div>
      <ChevronsUpDownIcon className="ml-auto" />
    </SidebarMenuButton>
  )
}

const platform = [
  { label: "Playground", icon: SquareTerminalIcon, sub: ["History", "Starred", "Settings"] },
  { label: "Models", icon: BotIcon },
  { label: "Documentation", icon: BookOpenIcon },
  { label: "Settings", icon: Settings2Icon },
]
const projects = [
  { label: "Design Engineering", icon: FrameIcon },
  { label: "Sales & Marketing", icon: PieChartIcon },
  { label: "Travel", icon: MapIcon },
  { label: "More", icon: MoreHorizontalIcon },
]

// The Figma sidebar: team switcher, Platform (with a sub menu) and Projects groups, and the user.
function Panel({ variant, collapsible, side = "left" }: { variant: Variant; collapsible: Collapsible; side?: "left" | "right" }) {
  return (
    // Stories keep the sidebar inside its frame: in an app it is fixed to the window edge.
    <Sidebar variant={variant} collapsible={collapsible} side={side} className="absolute h-full">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <Switcher label="Acme Inc" description="Enterprise" />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarMenu>
            {platform.map((item, i) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton tooltip={item.label} isActive={i === 0}>
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
                {item.sub && (
                  <SidebarMenuSub>
                    {item.sub.map((s, j) => (
                      <SidebarMenuSubItem key={s}>
                        <SidebarMenuSubButton href="#" isActive={j === 0}>
                          <span>{s}</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                )}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          <SidebarMenu>
            {projects.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton>
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <Switcher label="shadcn" description="m@example.com" />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      {collapsible !== "none" && <SidebarRail />}
    </Sidebar>
  )
}

// A 640-tall app frame, like the Figma variants, with the page beside the sidebar.
function App({
  variant = "sidebar",
  collapsible = "icon",
  side = "left",
  open,
  page = true,
}: {
  variant?: Variant
  collapsible?: Collapsible
  side?: "left" | "right"
  open?: boolean
  page?: boolean
}) {
  return (
    <SidebarProvider
      open={open}
      className="relative h-[640px] min-h-0 w-[720px] overflow-hidden rounded-lg border border-border"
      style={{ "--sidebar-width": variant === "sidebar" ? "16rem" : "17rem" } as CSSProperties}
    >
      <Panel variant={variant} collapsible={collapsible} side={side} />
      {page && (
        <SidebarInset>
          <header className="flex h-12 items-center gap-2 px-4">
            <SidebarTrigger />
            <span className="text-label-sm text-foreground">Dashboard</span>
          </header>
          <div className="flex-1 p-4 text-paragraph-sm text-muted-foreground">Press ⌘B or Ctrl+B to collapse the sidebar.</div>
        </SidebarInset>
      )}
    </SidebarProvider>
  )
}

const meta = {
  title: "Components/Sidebar",
  component: App,
  parameters: {
    design: { type: "figma", url: figmaUrl("2243:1763") },
    docs: {
      description: {
        component: `The Sidebar from the Figma kit (Sidebars page: Sidebar 2243:1763, MenuButton 2239:1350, MenuBadge 2239:1182, MenuSubButton 2239:1385, MenuSub 2239:1394, GroupLabel 2239:1410, Trigger 2239:1420): shadcn's Sidebar with Wright text styles, the sidebar-* tokens and the Wright focus ring. Variants sidebar, floating and inset; it collapses off-canvas or to icons (⌘B / Ctrl+B) and opens as a Sheet below 768px. In these stories the sidebar sits inside a 640-tall frame; in an app it is fixed to the window edge. Install with \`npx shadcn add kaungu/Wright/sidebar\` (button, input, separator, sheet, skeleton, tooltip and use-mobile come with it). [Open in Figma](${figmaUrl("2243:1763")})`,
      },
    },
  },
  argTypes: {
    variant: { control: { type: "inline-radio" }, options: ["sidebar", "floating", "inset"] },
    collapsible: { control: { type: "inline-radio" }, options: ["offcanvas", "icon", "none"] },
    side: { control: { type: "inline-radio" }, options: ["left", "right"] },
  },
} satisfies Meta<typeof App>

export default meta
type Story = StoryObj<typeof meta>

/** Try the variant, collapse mode and side. The trigger in the page header, the rail on the sidebar's edge and ⌘B / Ctrl+B all toggle it. */
export const Playground: Story = { args: { variant: "sidebar", collapsible: "icon", side: "left" } }

/** Figma's Sidebar set: each variant expanded and collapsed to icons. Collapsed buttons show their label in a tooltip on hover. */
export const Variants: Story = {
  render: () => (
    <Grid
      rowLabel="Variant"
      rows={["sidebar", "floating", "inset"] as const}
      columnLabel="State"
      columns={["expanded", "collapsed"] as const}
      cell={(variant, state) => (
        <div className="w-72">
          <SidebarProvider
            open={state === "expanded"}
            className="relative h-[640px] min-h-0"
            style={{ "--sidebar-width": variant === "sidebar" ? "16rem" : "17rem" } as CSSProperties}
          >
            <Panel variant={variant} collapsible="icon" />
          </SidebarProvider>
        </div>
      )}
    />
  ),
}

const pseudo = {
  hover: '[data-force="hover"] [data-slot="sidebar-menu-button"], [data-force="hover"] [data-slot="sidebar-menu-sub-button"]',
  focusVisible:
    '[data-force="focus"] [data-slot="sidebar-menu-button"], [data-force="focus"] [data-slot="sidebar-menu-sub-button"]',
}
const states = ["default", "hover", "active", "focus-visible", "disabled"] as const
const force = (state: (typeof states)[number]) =>
  state === "hover" ? "hover" : state === "focus-visible" ? "focus" : undefined

// Parts outside a provider still need one: useSidebar reads it.
function Parts({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider className="min-h-0 w-auto">
      <Sidebar collapsible="none" className="h-auto w-52 bg-transparent">
        <SidebarMenu>{children}</SidebarMenu>
      </Sidebar>
    </SidebarProvider>
  )
}

/** Sidebar.MenuButton: both variants at every size, in each state (hover and focus forced with the pseudo-states addon). */
export const MenuButtonStates: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Variant · Size"
      rows={["default · default", "default · sm", "default · lg", "outline · default", "outline · sm", "outline · lg"] as const}
      columnLabel="State"
      columns={states}
      force={force}
      cell={(row, state) => {
        const [variant, size] = row.split(" · ") as ["default" | "outline", "default" | "sm" | "lg"]
        return (
          <Parts>
            <SidebarMenuItem>
              {size === "lg" ? (
                <SidebarMenuButton size="lg" variant={variant} isActive={state === "active"} disabled={state === "disabled"}>
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                    <SquareTerminalIcon />
                  </div>
                  <div className="grid flex-1 text-left">
                    <span className="truncate text-label-sm">Playground</span>
                    <span className="truncate text-label-xs">Enterprise</span>
                  </div>
                </SidebarMenuButton>
              ) : (
                <SidebarMenuButton size={size} variant={variant} isActive={state === "active"} disabled={state === "disabled"}>
                  <SquareTerminalIcon />
                  <span>Playground</span>
                </SidebarMenuButton>
              )}
            </SidebarMenuItem>
          </Parts>
        )
      }}
    />
  ),
}

/** Sidebar.MenuSubButton at md and sm, plus Sidebar.MenuBadge on a button. */
export const SubButtonAndBadge: Story = {
  parameters: { pseudo },
  render: () => (
    <div className="flex flex-col gap-8">
      <Grid
        rowLabel="Size"
        rows={["md", "sm"] as const}
        columnLabel="State"
        columns={states}
        force={force}
        cell={(size, state) => (
          <Parts>
            <SidebarMenuItem>
              <SidebarMenuSubButton href="#" size={size} isActive={state === "active"} aria-disabled={state === "disabled" || undefined}>
                <span>History</span>
              </SidebarMenuSubButton>
            </SidebarMenuItem>
          </Parts>
        )}
      />
      <Parts>
        <SidebarMenuItem>
          <SidebarMenuButton>
            <InboxIcon />
            <span>Inbox</span>
          </SidebarMenuButton>
          <SidebarMenuBadge>24</SidebarMenuBadge>
        </SidebarMenuItem>
      </Parts>
    </div>
  ),
}

/** Loading: SidebarMenuSkeleton rows (with and without an icon), built on the Skeleton item. */
export const Loading: Story = {
  render: () => (
    <Parts>
      {[0, 1, 2, 3].map((i) => (
        <SidebarMenuItem key={i}>
          <SidebarMenuSkeleton showIcon={i % 2 === 0} />
        </SidebarMenuItem>
      ))}
    </Parts>
  ),
}

/** Below 768px the sidebar opens as a Sheet from the trigger. Switch the viewport to a phone to see it. */
export const Mobile: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" } },
  args: { variant: "sidebar", collapsible: "offcanvas" },
}
