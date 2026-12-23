import { Rulers } from "~/components/site/rulers"
import { SiteFooter } from "~/components/site/site-footer"
import { SiteHeader } from "~/components/site/site-header"
import { componentCount, lastSynced } from "~/lib/site"

/**
 * The outer shell every page shares: one boxed column with rulers down both edges, the floating top
 * navigation and the footer. The landing page, the roadmap and the docs all sit inside it.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="xl:px-(--ruler-width)">
      <a
        href="#content"
        className="sr-only z-50 rounded-lg bg-primary px-4 py-2 text-label-sm text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <div className="relative mx-auto flex min-h-svh max-w-(--page-width) flex-col border-border xl:border-x">
        <Rulers />
        <SiteHeader synced={lastSynced()} components={componentCount()} />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </div>
    </div>
  )
}
