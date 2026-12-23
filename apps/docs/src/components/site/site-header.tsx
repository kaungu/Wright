"use client"

import { useState } from "react"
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
  const pathname = usePathname()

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
      {/* The page fades out behind the floating bar, so text never runs into its edge. */}
      <header className="pointer-events-none sticky top-0 z-30 bg-linear-to-b from-background from-40% to-transparent px-3 pt-3 pb-3 sm:px-6">
        <div className="pointer-events-auto mx-auto flex h-14 max-w-240 items-center gap-2 rounded-xl border border-border bg-background pr-2 pl-2.5 shadow-sm">
          <Logo />
          <NavigationMenu className="ml-2 flex-none max-lg:hidden" aria-label="Main">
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
          <div className="ml-auto flex items-center gap-1">
            <div className="mr-2 w-60 max-lg:hidden">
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
              className="max-sm:hidden"
              render={<a href={links.github} target="_blank" rel="noreferrer" />}
              nativeButton={false}
            >
              <GitHubLogo />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              className="lg:hidden"
              aria-label="Open menu"
              onClick={() => setMenu(true)}
            >
              <MenuIcon />
            </Button>
          </div>
        </div>
      </header>

      {/* The lip under the bar. It isn't sticky: it slides away beneath the bar as you scroll. */}
      <div className="relative z-10 -mt-3 px-6 sm:px-12">
        <div className="mx-auto flex h-10 w-fit max-w-full items-center gap-2 rounded-b-xl border border-t-0 border-border bg-background-secondary pr-2 pl-4 text-label-xs text-muted-foreground">
          <FigmaLogo className="size-3 shrink-0" />
          <span className="truncate">
            <span className="text-foreground">Figma library in sync with the code</span>
            <span className="max-sm:hidden"> · {synced}</span>
          </span>
          <Button
            variant="ghost"
            size="xs"
            render={<a href={links.figma} target="_blank" rel="noreferrer" />}
            nativeButton={false}
          >
            Open in Figma
            <ArrowUpRightIcon />
          </Button>
        </div>
      </div>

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
