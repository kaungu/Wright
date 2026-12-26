"use client"

import { useState } from "react"
import { MenuIcon } from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Logo } from "~/components/site/logo"
import { Search } from "~/components/site/search"
import { SidebarNav } from "~/components/site/sidebar-nav"
import { BrandPicker, ThemeToggle } from "~/components/site/theme-controls"

function GitHubIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

function FigmaIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8.5 24a4 4 0 0 0 4-4v-4h-4a4 4 0 0 0 0 8Zm0-16h4V0h-4a4 4 0 0 0 0 8Zm0 8h4V8h-4a4 4 0 0 0 0 8Zm8-8a4 4 0 1 0-4-4v4h4Zm0 0a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
    </svg>
  )
}

export function SiteHeader() {
  const [menu, setMenu] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="flex h-(--header-height) items-center gap-3 px-5 sm:px-8 xl:px-12">
        <FancyButton variant="ghost" size="icon-sm" className="lg:hidden" aria-label="Open menu" onClick={() => setMenu(true)}>
          <MenuIcon />
        </FancyButton>
        <div className="lg:hidden">
          <Logo />
        </div>
        <div className="hidden flex-1 sm:flex lg:max-w-80">
          <Search />
        </div>
        <div className="ml-auto flex items-center gap-1">
          <div className="sm:hidden">
            <Search compact />
          </div>
          <BrandPicker />
          <ThemeToggle />
          <FancyButton
            variant="ghost"
            size="icon-sm"
            aria-label="Figma kit"
            className="max-sm:hidden"
            render={<a href="https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY" target="_blank" rel="noreferrer" />}
            nativeButton={false}
          >
            <FigmaIcon />
          </FancyButton>
          <FancyButton
            variant="ghost"
            size="icon-sm"
            aria-label="GitHub"
            className="max-sm:hidden"
            render={<a href="https://github.com/kaungu/Wright" target="_blank" rel="noreferrer" />}
            nativeButton={false}
          >
            <GitHubIcon />
          </FancyButton>
        </div>
      </div>
      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent side="left" className="w-(--sidebar-width) p-0">
          <SheetHeader className="h-(--header-height) justify-center px-5">
            <SheetTitle render={<div />}>
              <Logo />
            </SheetTitle>
          </SheetHeader>
          <div className="scrollbar-thin overflow-y-auto px-3 pb-8">
            <SidebarNav onNavigate={() => setMenu(false)} />
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
