import { Logo } from "~/components/site/logo"
import { SidebarNav } from "~/components/site/sidebar-nav"

/** The fixed left column on large screens. Small screens get the same nav in a sheet (SiteHeader). */
export function SiteSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-(--sidebar-width) flex-col border-r border-border bg-background lg:flex">
      <div className="flex h-(--header-height) shrink-0 items-center px-5">
        <Logo />
      </div>
      <div className="scrollbar-thin flex-1 overflow-y-auto px-3 pb-8">
        <SidebarNav />
      </div>
    </aside>
  )
}
