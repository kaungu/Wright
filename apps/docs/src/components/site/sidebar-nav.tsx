"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { NavIcon } from "~/components/site/nav-icons"
import { nav, type NavItem, type NavSection } from "~/lib/nav"

const itemsOf = (section: NavSection) => section.groups.flatMap((group) => group.items)

function isActive(pathname: string, href: string) {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`
  return path === href
}

/** A page with an icon (Get started, Foundations). */
function PageLink({ item, active, onNavigate }: { item: NavItem; active: boolean; onNavigate?: () => void }) {
  return (
    <Link
      href={item.href}
      className={cn(
        "flex h-8 items-center gap-2 rounded-lg px-2 text-label-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-border-focus-ring",
        active ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground"
      )}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
    >
      <NavIcon href={item.href} className={cn("size-4 shrink-0", active && "text-content-brand")} />
      {item.title}
    </Link>
  )
}

/**
 * Items on a line, under the section title. At rest the only line is the connector, from the title down to
 * the open page. The full line shows while the pointer or keyboard focus is in the menu.
 */
function LineList({ items, pathname, onNavigate }: { items: NavItem[]; pathname: string; onNavigate?: () => void }) {
  const current = items.findIndex((item) => isActive(pathname, item.href))
  const row = "flex h-8 items-center rounded-lg px-4 text-label-sm"

  return (
    <div className="relative ml-4 flex flex-col before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-border before:opacity-0 before:transition-opacity before:duration-fast group-hover/nav:before:opacity-100 group-has-focus-visible/nav:before:opacity-100">
      {current >= 0 && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-3 rounded-bl-md border-b border-l border-content-brand transition-[height] duration-base ease-glide motion-reduce:transition-none"
          // Rows are 32 tall, and the line ends at the middle of the open one.
          style={{ height: `calc(var(--spacing) * ${current * 8 + 4})` }}
        />
      )}
      {items.map((item, index) =>
        item.soon ? (
          <span key={item.href} className={cn(row, "text-content-tertiary")}>
            {item.title}
          </span>
        ) : (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              row,
              "outline-none transition-colors focus-visible:ring-3 focus-visible:ring-border-focus-ring",
              index === current ? "text-content-brand" : "text-muted-foreground hover:text-foreground"
            )}
            aria-current={index === current ? "page" : undefined}
            onClick={onNavigate}
          >
            {item.title}
          </Link>
        )
      )}
    </div>
  )
}

/** Scrolls the menu, not the page, so the open page is in view after a search or a direct visit. */
function revealCurrent(root: HTMLElement | null) {
  const link = root?.querySelector<HTMLElement>('[aria-current="page"]')
  let scroller = root?.parentElement
  while (scroller && !/auto|scroll/.test(getComputedStyle(scroller).overflowY)) scroller = scroller.parentElement
  if (!link || !scroller || scroller === document.documentElement || scroller === document.body) return
  const box = scroller.getBoundingClientRect()
  const { top, bottom } = link.getBoundingClientRect()
  if (top < box.top || bottom > box.bottom) scroller.scrollTop += top - box.top - box.height / 2
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const root = useRef<HTMLElement>(null)
  const [toggled, setToggled] = useState<Record<string, boolean>>({})

  useEffect(() => revealCurrent(root.current), [pathname])

  return (
    <nav ref={root} aria-label="Docs" className="group/nav flex flex-col">
      {nav.map((section, index) => {
        const items = itemsOf(section)
        const soon = items.every((item) => item.soon)
        const open = toggled[section.title] ?? !soon
        return (
          <div key={section.title} className={cn("py-4", index > 0 && "border-t border-dashed border-border")}>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setToggled((t) => ({ ...t, [section.title]: !open }))}
              className="flex h-8 w-full items-center gap-2 rounded-lg px-2 text-label-sm-strong text-foreground outline-none focus-visible:ring-3 focus-visible:ring-border-focus-ring"
            >
              {section.title}
              {soon && (
                <span className="rounded-sm bg-muted px-1 font-mono text-label-xs text-muted-foreground">Soon</span>
              )}
              <ChevronDownIcon
                className={cn("ml-auto size-4 text-muted-foreground transition-transform", !open && "-rotate-90")}
              />
            </button>
            {open && (
              <div className="mt-1">
                {section.lines ? (
                  <LineList items={items} pathname={pathname} onNavigate={onNavigate} />
                ) : (
                  <div className="flex flex-col gap-1">
                    {items.map((item) => (
                      <PageLink
                        key={item.href}
                        item={item}
                        active={isActive(pathname, item.href)}
                        onNavigate={onNavigate}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )
}
