"use client"

import {
  BarChart3Icon,
  ChevronsUpDownIcon,
  FileTextIcon,
  HomeIcon,
  SettingsIcon,
  UsersIcon,
  WalletIcon,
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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"

type Variant = "sidebar" | "floating" | "inset"
type Collapsible = "offcanvas" | "icon" | "none"

const main = [
  { label: "Home", icon: HomeIcon },
  { label: "Invoices", icon: FileTextIcon, badge: "3", sub: ["All", "Open", "Overdue"] },
  { label: "Payouts", icon: WalletIcon },
  { label: "Customers", icon: UsersIcon },
  { label: "Reports", icon: BarChart3Icon },
]

function Switcher({ label, description, initials }: { label: string; description: string; initials: string }) {
  return (
    <SidebarMenuButton size="lg">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-label-xs text-sidebar-primary-foreground">
        {initials}
      </div>
      <div className="grid flex-1 text-left">
        <span className="truncate text-label-sm">{label}</span>
        <span className="truncate text-label-xs text-muted-foreground">{description}</span>
      </div>
      <ChevronsUpDownIcon className="ml-auto" />
    </SidebarMenuButton>
  )
}

/**
 * A Wright sidebar in a framed app. In a real app the sidebar is fixed to the window edge; here
 * `absolute h-full` keeps it inside the preview, as the Storybook stories do.
 */
export default function SidebarApp({
  variant = "sidebar",
  collapsible = "icon",
}: {
  variant?: Variant
  collapsible?: Collapsible
}) {
  return (
    <SidebarProvider className="relative h-[30rem] min-h-0 w-full overflow-hidden rounded-lg border border-border">
      <Sidebar variant={variant} collapsible={collapsible} className="absolute h-full">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <Switcher label="Acme Ltd" description="Business plan" initials="AC" />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              {main.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton tooltip={item.label} isActive={item.label === "Invoices"}>
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                  {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                  {item.sub && (
                    <SidebarMenuSub>
                      {item.sub.map((s, j) => (
                        <SidebarMenuSubItem key={s}>
                          <SidebarMenuSubButton href="#" isActive={j === 1}>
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
          <SidebarGroup>
            <SidebarGroupLabel>Account</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                  <SettingsIcon />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <Switcher label="Wanjiru Njoroge" description="Finance lead" initials="WN" />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        {collapsible !== "none" && <SidebarRail />}
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b border-border px-4">
          {collapsible !== "none" && <SidebarTrigger />}
          <span className="text-label-sm">Open invoices</span>
        </header>
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="h-3 w-1/3 rounded-full bg-muted" />
          <div className="h-24 rounded-lg bg-muted" />
          <div className="h-24 rounded-lg bg-muted" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
