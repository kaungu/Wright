"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  BookOpenIcon,
  BoxIcon,
  ChevronDownIcon,
  CompassIcon,
  DownloadIcon,
  LayersIcon,
  PaletteIcon,
  RulerIcon,
  ShapesIcon,
  SquareRoundCornerIcon,
  TypeIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { nav, type NavItem } from "~/lib/nav"

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  "/": BookOpenIcon,
  "/get-started/installation/": DownloadIcon,
  "/get-started/principles/": CompassIcon,
  "/foundations/colour/": PaletteIcon,
  "/foundations/typography/": TypeIcon,
  "/foundations/spacing/": RulerIcon,
  "/foundations/radius/": SquareRoundCornerIcon,
  "/foundations/elevation/": LayersIcon,
  "/foundations/iconography/": ShapesIcon,
}

function isActive(pathname: string, href: string) {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`
  return path === href
}

function Soon() {
  return (
    <span className="ml-auto rounded-sm bg-muted px-1 font-mono text-label-xs text-muted-foreground">Soon</span>
  )
}

/** A top-level page (Get started, Foundations): icon + title. */
function PageLink({ item, pathname, onNavigate }: { item: NavItem; pathname: string; onNavigate?: () => void }) {
  const Icon = icons[item.href] ?? BoxIcon
  const active = isActive(pathname, item.href)
  const className = cn(
    "flex h-8 items-center gap-2 rounded-lg px-2 text-label-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-border-focus-ring",
    active ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground",
    item.soon && "pointer-events-none text-content-tertiary"
  )
  const content = (
    <>
      <Icon className={cn("size-4 shrink-0", active && "text-content-brand")} />
      {item.title}
      {item.soon && <Soon />}
    </>
  )
  if (item.soon) return <span className={className}>{content}</span>
  return (
    <Link href={item.href} className={className} aria-current={active ? "page" : undefined} onClick={onNavigate}>
      {content}
    </Link>
  )
}

/** A component page: indented under its group, with the active line on the left like AlignUI. */
function ComponentLink({ item, pathname, onNavigate }: { item: NavItem; pathname: string; onNavigate?: () => void }) {
  const active = isActive(pathname, item.href)
  const className = cn(
    "relative -ml-px flex h-8 items-center border-l pl-4 pr-2 text-label-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-border-focus-ring",
    active
      ? "border-content-brand text-content-brand"
      : "border-transparent text-muted-foreground hover:border-content-tertiary hover:text-foreground",
    item.soon && "text-content-tertiary"
  )
  if (item.soon)
    return (
      <span className={className}>
        {item.title}
        <Soon />
      </span>
    )
  return (
    <Link href={item.href} className={className} aria-current={active ? "page" : undefined} onClick={onNavigate}>
      {item.title}
    </Link>
  )
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const [closed, setClosed] = useState<Record<string, boolean>>({})

  return (
    <nav aria-label="Docs" className="flex flex-col">
      {nav.map((section, index) => {
        const open = !closed[section.title]
        return (
          <div key={section.title} className={cn("py-4", index > 0 && "border-t border-dashed border-border")}>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setClosed((c) => ({ ...c, [section.title]: open }))}
              className="flex h-8 w-full items-center justify-between rounded-lg px-2 text-label-sm-strong text-foreground outline-none focus-visible:ring-3 focus-visible:ring-border-focus-ring"
            >
              {section.title}
              <ChevronDownIcon className={cn("size-4 text-muted-foreground transition-transform", !open && "-rotate-90")} />
            </button>
            {open && (
              <div className="mt-1 flex flex-col gap-1">
                {section.groups.map((group) =>
                  group.title ? (
                    <div key={group.title} className="mt-2 first:mt-0">
                      <div className="flex h-8 items-center px-2 text-label-xs text-content-tertiary uppercase tracking-wide">
                        {group.title}
                      </div>
                      <div className="ml-2 flex flex-col border-l border-border">
                        {group.items.map((item) => (
                          <ComponentLink key={item.href} item={item} pathname={pathname} onNavigate={onNavigate} />
                        ))}
                      </div>
                    </div>
                  ) : (
                    group.items.map((item) => (
                      <PageLink key={item.href} item={item} pathname={pathname} onNavigate={onNavigate} />
                    ))
                  )
                )}
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )
}
