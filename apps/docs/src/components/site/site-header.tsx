"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  BotIcon,
  BoxIcon,
  BugIcon,
  GitPullRequestIcon,
  HistoryIcon,
  MenuIcon,
  PaletteIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { FigmaLogo, GitHubLogo } from "~/components/site/nav-icons"
import { Logo } from "~/components/site/logo"
import { Search } from "~/components/site/search"
import { SidebarNav } from "~/components/site/sidebar-nav"
import { BrandPicker, ThemeToggle } from "~/components/site/theme-controls"
import { introduction, links } from "~/lib/links"
import { cn } from "@/lib/utils"

type MenuLink = {
  title: string
  description: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

const external = (href: string) => href.startsWith("http")

/** Next's Link for pages of this site, a new tab for everything else. */
function linkFor(href: string) {
  return external(href) ? <a href={href} target="_blank" rel="noreferrer" /> : <Link href={href} />
}

function MenuList({ items, wide }: { items: MenuLink[]; wide?: boolean }) {
  return (
    <ul className={cn("grid gap-1", wide ? "w-[36rem] grid-cols-2" : "w-72")}>
      {items.map(({ title, description, href, icon: Icon }) => (
        <li key={title}>
          <NavigationMenuLink render={linkFor(href)} className="h-full items-start gap-3">
            <FeaturedIcon variant="outline" size="sm">
              <Icon />
            </FeaturedIcon>
            <span className="flex flex-col gap-0.5">
              <span className="flex items-center gap-1">
                {title}
                {external(href) && <ArrowUpRightIcon className="size-3 text-muted-foreground" />}
              </span>
              <span className="text-paragraph-xs text-muted-foreground">{description}</span>
            </span>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  )
}

export function SiteHeader({ synced, components }: { synced: string; components: number }) {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  const products: MenuLink[] = [
    { title: "Components", description: `${components} React components on Base UI`, href: "/components/button/", icon: BoxIcon },
    { title: "Figma kit", description: "The same components, for designers", href: links.figma, icon: FigmaLogo },
    { title: "Tokens", description: "Figma's variables as CSS and Tailwind", href: "/foundations/colour/", icon: PaletteIcon },
    { title: "AI rules", description: "So your AI tool builds with Wright", href: "/#ai", icon: BotIcon },
  ]
  const resources: MenuLink[] = [
    { title: "Introduction", description: "What Wright is and how it fits together", href: introduction, icon: BookOpenIcon },
    { title: "Changelog", description: "What changed, with a link to each change", href: links.changelog, icon: HistoryIcon },
    { title: "Contributing", description: "How to propose a fix or a component", href: links.contributing, icon: GitPullRequestIcon },
    { title: "Report a problem", description: "Tell us what's broken or missing", href: links.issues, icon: BugIcon },
  ]

  const inDocs = /^\/(components|foundations|get-started)\//.test(pathname)
  const onRoadmap = pathname.startsWith("/roadmap")

  return (
    <>
      <header className="pointer-events-none sticky -top-2 z-30 px-3 pt-5 xl:pt-6">
        <div className="site-raised pointer-events-auto relative z-10 mx-auto flex h-15 max-w-238 items-center gap-2 rounded-[1.25rem] pr-3 pl-3 lg:h-18 lg:rounded-3xl lg:pr-4.5 lg:pl-4">
          <Logo />
          <NavigationMenu className="ml-3 flex-none max-lg:hidden" aria-label="Main">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-3">Products</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <MenuList items={products} wide />
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<Link href={introduction} />}
                  active={inDocs}
                  className="h-9 rounded-md px-3"
                >
                  Docs
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<Link href="/roadmap/" />}
                  active={onRoadmap}
                  className="h-9 rounded-md px-3"
                >
                  Roadmap
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-3">Resources</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <MenuList items={resources} />
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <div className="ml-auto flex items-center gap-2">
            <div className="w-56 max-lg:hidden">
              <Search />
            </div>
            <div className="lg:hidden">
              <Search compact />
            </div>
            <div className="max-sm:hidden">
              <BrandPicker />
            </div>
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Wright on GitHub"
              className="site-raised-sm max-sm:hidden"
              render={<a href={links.github} target="_blank" rel="noreferrer" />}
              nativeButton={false}
            >
              <GitHubLogo />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              className="site-raised-sm lg:hidden"
              aria-label="Open menu"
              onClick={() => setMenu(true)}
            >
              <MenuIcon />
            </Button>
          </div>
        </div>
        {/* The lip under the bar. It slides up behind the bar once the page moves. */}
        <div className="absolute inset-x-7 top-full overflow-hidden sm:inset-x-9">
          <div
            inert={scrolled}
            className={cn(
              "pointer-events-auto mx-auto flex h-11 max-w-226 items-center gap-2 rounded-b-[1.125rem] border border-t-0 border-site-line bg-site-well pr-2 pl-4 text-label-sm text-muted-foreground transition-transform duration-slower ease-glide",
              scrolled && "-translate-y-full"
            )}
          >
            <FigmaLogo className="size-3.5 shrink-0" />
            <span className="truncate">
              <span className="text-foreground">Figma library in sync with the code</span>
              <span className="max-sm:hidden"> · {synced}</span>
            </span>
            <a
              href={links.figma}
              target="_blank"
              rel="noreferrer"
              className="ml-auto flex h-8 shrink-0 items-center gap-1 rounded-lg px-2 text-foreground outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-border-focus-ring"
            >
              <span className="max-sm:sr-only">Open in Figma</span>
              <ArrowUpRightIcon className="size-4 text-muted-foreground" />
            </a>
          </div>
        </div>
      </header>
      {/* Keeps the lip's place in the page. */}
      <div aria-hidden="true" className="h-11" />

      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent side="right" className="w-80 max-w-full gap-0 p-0">
          <SheetHeader className="h-14 justify-center border-b border-border px-5">
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <div className="scrollbar-thin overflow-y-auto px-3 pb-8">
            <div className="flex flex-col gap-1 border-b border-dashed border-border py-4">
              {[
                { title: "Roadmap", href: "/roadmap/" },
                { title: "Figma kit", href: links.figma },
                { title: "GitHub", href: links.github },
              ].map((item) => (
                <Button
                  key={item.title}
                  variant="ghost"
                  className="justify-start px-2"
                  render={linkFor(item.href)}
                  nativeButton={false}
                  onClick={() => setMenu(false)}
                >
                  {item.title}
                  {external(item.href) && <ArrowUpRightIcon className="size-3 text-muted-foreground" />}
                </Button>
              ))}
            </div>
            <SidebarNav onNavigate={() => setMenu(false)} />
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
