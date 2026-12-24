import Link from "next/link"
import { ChevronRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { FigmaLogo, GitHubLogo } from "~/components/site/nav-icons"
import { Emblem } from "~/components/site/logo"
import { FooterScene } from "~/components/site/footer-scene"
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
    // Dark in both modes: it's always night down here.
    <footer className="dark relative z-10 mt-24 px-3 pb-3 text-foreground lg:mt-32 xl:px-7.5 xl:pb-7.5">
      <div className="relative overflow-hidden rounded-[2rem] bg-[#111112]">
        <div className="relative z-10 flex flex-col gap-14 p-6 pt-10 sm:p-10 xl:p-16">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.7fr]">
            <div className="flex flex-col items-start gap-8">
              <Emblem className="h-6 w-auto text-white" />
              <p className="max-w-80 text-label-lg text-muted-foreground">The right design system, from Figma to code. Free and open source.</p>
              <Button variant="secondary" size="md" render={<Link href={installation} />} nativeButton={false}>
                Get started
                <ChevronRightIcon />
              </Button>
            </div>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
              {columns.map((column) => (
                <div key={column.title} className="flex flex-col gap-5">
                  <h2 className="text-label-sm text-muted-foreground">{column.title}</h2>
                  <ul className="flex flex-col gap-3.5">
                    {column.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          {...(item.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                          className="rounded-sm text-paragraph-md text-white outline-none transition-opacity hover:opacity-70 focus-visible:ring-3 focus-visible:ring-border-focus-ring"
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
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-paragraph-sm text-muted-foreground">
            <span>© 2026 Ryan Kaungu. Built on shadcn/ui and Base UI.</span>
            <span className="flex gap-1">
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
            </span>
          </div>
        </div>
        <FooterScene />
      </div>
    </footer>
  )
}
