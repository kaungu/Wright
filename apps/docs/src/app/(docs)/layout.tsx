import { Pager } from "~/components/site/pager"
import { SiteShell } from "~/components/site/site-shell"
import { SiteSidebar } from "~/components/site/site-sidebar"
import { Toc } from "~/components/site/toc"

// Docs pages keep the site's top navigation and sit in the same box as the landing page: the sidebar,
// the reading column and "On this page" are close together, so nothing is a long mouse trip away.
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell docs>
      <div className="mt-8 grid border-t border-site-line lg:grid-cols-[var(--sidebar-width)_minmax(0,1fr)] xl:grid-cols-[var(--sidebar-width)_minmax(0,1fr)_var(--toc-width)]">
        <SiteSidebar />
        <main id="content" className="min-w-0 px-5 pt-10 pb-24 sm:px-8">
          <article data-doc>{children}</article>
          <Pager />
        </main>
        <Toc />
      </div>
    </SiteShell>
  )
}
