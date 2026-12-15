import { Pager } from "~/components/site/pager"
import { SiteHeader } from "~/components/site/site-header"
import { SiteSidebar } from "~/components/site/site-sidebar"
import { Toc } from "~/components/site/toc"

// The AlignUI-style frame: sidebar on the left, a boxed reading column in the middle, and
// "On this page" on the right. Every page (MDX or TSX) renders into the article.
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-svh">
      <SiteSidebar />
      <div className="lg:pl-(--sidebar-width)">
        <SiteHeader />
        <div className="mx-auto grid w-full max-w-[calc(var(--content-width)+var(--toc-width)+8rem)] gap-16 px-5 pt-10 pb-24 sm:px-8 xl:grid-cols-[minmax(0,1fr)_var(--toc-width)] xl:px-12">
          <main id="content" className="mx-auto w-full max-w-(--content-width) min-w-0 xl:mx-0">
            <article data-doc>{children}</article>
            <Pager />
            <footer className="mt-16 border-t border-dashed border-border pt-6 font-mono text-paragraph-xs text-muted-foreground">
              Wright, the right design system. MIT licence. Built on shadcn/ui and Base UI.
            </footer>
          </main>
          <Toc />
        </div>
      </div>
    </div>
  )
}
