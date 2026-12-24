import { SidebarNav } from "~/components/site/sidebar-nav"

/**
 * The docs' left column on large screens. It sits inside the page box, next to the text, and stays put
 * while the page scrolls. Small screens get the same nav in a sheet (SiteHeader).
 */
export function SiteSidebar() {
  return (
    <aside className="border-r border-site-line max-lg:hidden">
      <div className="scrollbar-thin sticky top-(--header-height) max-h-[calc(100svh-var(--header-height))] overflow-y-auto px-3 pt-4 pb-12">
        <SidebarNav />
      </div>
    </aside>
  )
}
