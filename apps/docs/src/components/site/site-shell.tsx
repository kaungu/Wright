import { RailCrossing } from "~/components/site/rail"
import { Rulers } from "~/components/site/rulers"
import { SiteFooter } from "~/components/site/site-footer"
import { SiteHeader } from "~/components/site/site-header"
import { cn } from "@/lib/utils"
import { componentCount, lastSynced } from "~/lib/site"

/**
 * The outer shell every page shares: a ruler down each edge of the window, one wide column between two rails, the
 * floating top navigation and the footer. The docs keep a narrower column, so the sidebar and "On this page" stay
 * close to the text on big screens.
 */
export function SiteShell({ children, docs }: { children: React.ReactNode; docs?: boolean }) {
  return (
    // `clip` hides the lines that run past the rails without turning off the sticky navigation.
    <div className="relative overflow-x-clip bg-canvas">
      <a
        href="#content"
        className="sr-only z-50 rounded-lg bg-primary px-4 py-2 text-label-sm text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Rulers />
      <div
        className={cn(
          "relative mx-auto flex min-h-svh flex-col border-site-line xl:w-[calc(100%-14rem)] xl:border-x",
          docs ? "max-w-304" : "max-w-360"
        )}
      >
        <RailCrossing className="top-15 -mb-px" />
        <SiteHeader synced={lastSynced()} components={componentCount()} />
        <div className="flex-1">{children}</div>
      </div>
      <SiteFooter />
    </div>
  )
}
