import Link from "next/link"

import { Button } from "@/components/ui/button"
import { FigmaLogo, GitHubLogo } from "~/components/site/nav-icons"
import { Wordmark } from "~/components/site/logo"
import { installation, introduction, links } from "~/lib/links"

const columns = [
  {
    title: "Design system",
    items: [
      { label: "Introduction", href: introduction },
      { label: "Installation", href: installation },
      { label: "Principles", href: "/get-started/principles/" },
      { label: "Roadmap", href: "/roadmap/" },
    ],
  },
  {
    title: "Foundations",
    items: [
      { label: "Colour", href: "/foundations/colour/" },
      { label: "Typography", href: "/foundations/typography/" },
      { label: "Spacing", href: "/foundations/spacing/" },
      { label: "Elevation", href: "/foundations/elevation/" },
    ],
  },
  {
    title: "Components",
    items: [
      { label: "Button", href: "/components/button/" },
      { label: "Input", href: "/components/input/" },
      { label: "Dialog", href: "/components/dialog/" },
      { label: "Data table", href: "/components/data-table/" },
    ],
  },
  {
    title: "Project",
    items: [
      { label: "Changelog", href: links.changelog },
      { label: "Contributing", href: links.contributing },
      { label: "Report a problem", href: links.issues },
      { label: "MIT licence", href: links.licence },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t border-border">
      <div className="grid gap-12 px-6 pt-12 pb-16 sm:px-12 lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-col items-start gap-4">
          <p className="max-w-60 text-label-lg">The right design system, from Figma to code.</p>
          <div className="-ml-2 flex gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Wright on GitHub"
              render={<a href={links.github} target="_blank" rel="noreferrer" />}
              nativeButton={false}
            >
              <GitHubLogo />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Wright in Figma"
              render={<a href={links.figma} target="_blank" rel="noreferrer" />}
              nativeButton={false}
            >
              <FigmaLogo />
            </Button>
          </div>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-4">
              <h2 className="text-label-sm">{column.title}</h2>
              <ul className="flex flex-col gap-3">
                {column.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      {...(item.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                      className="rounded-sm text-paragraph-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-border-focus-ring"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-6 py-4 text-paragraph-sm text-muted-foreground sm:px-12">
        <span>© 2026 Ryan Kaungu</span>
        <span>Free and open source, on shadcn/ui and Base UI</span>
      </div>
      {/* The name, as wide as the box, the way ryan.ke opens. */}
      <div className="border-t border-border px-6 pt-12 pb-8 sm:px-12">
        <Wordmark className="h-auto w-full text-foreground" />
      </div>
    </footer>
  )
}
