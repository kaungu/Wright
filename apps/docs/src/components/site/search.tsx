"use client"

import { Command as CommandPrimitive } from "cmdk"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  ChevronRightIcon,
  CornerDownLeftIcon,
  MoonIcon,
  SearchIcon,
  SearchXIcon,
  SunIcon,
  XIcon,
} from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog"
import { Kbd } from "@/components/ui/kbd"
import { FigmaLogo, GitHubLogo, NavIcon } from "~/components/site/nav-icons"
import { pages } from "~/lib/nav"
import { setTheme, useTheme } from "~/lib/theme"

type Row = {
  title: string
  keywords?: string
  icon: React.ReactNode
  external?: boolean
  run: () => void
}

type Group = { title: string; rows: Row[] }

const popular = ["/components/button/", "/foundations/colour/", "/get-started/installation/"]

const normalise = (text: string) => text.toLowerCase().replace(/[\s-]+/g, "")

/** How well a row matches: its name first, then the other names people use for it. 0 is no match. */
function score(row: Row, query: string) {
  const q = normalise(query)
  const title = normalise(row.title)
  if (title === q) return 5
  if (title.startsWith(q)) return 4
  if (title.includes(q)) return 3
  if (q.length < 3 || !row.keywords) return 0
  const names = row.keywords.split(",").map(normalise)
  if (names.some((name) => name.startsWith(q))) return 2
  return names.some((name) => name.includes(q)) ? 1 : 0
}

function search(groups: Group[], query: string): Group[] {
  return groups
    .map((group) => {
      const hits = group.rows
        .map((row) => ({ row, score: score(row, query) }))
        .filter((hit) => hit.score > 0)
        .sort((a, b) => b.score - a.score)
      return { title: group.title, rows: hits.map((hit) => hit.row), best: hits[0]?.score ?? 0 }
    })
    .filter((group) => group.rows.length > 0)
    .sort((a, b) => b.best - a.best)
}

/** ⌘K search over every page, built from Wright's Command and Dialog. Figma: Wright Site, Search page. */
export function Search({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false)

  // The header can hold both sizes at once. Only the full one listens, so the shortcut opens one window.
  useEffect(() => {
    if (compact) return
    function onKey(event: KeyboardEvent) {
      if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !isTyping(event))) {
        event.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [compact])

  return (
    <>
      {compact ? (
        <FancyButton variant="ghost" size="icon-sm" aria-label="Search" onClick={() => setOpen(true)}>
          <SearchIcon />
        </FancyButton>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-9 w-full max-w-80 items-center gap-2 rounded-lg border border-input bg-background px-3 text-paragraph-sm text-muted-foreground shadow-bevel-outline outline-none transition-colors hover:bg-accent focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-border-focus-ring"
        >
          <SearchIcon className="size-4" />
          Search the system…
          <Kbd className="ml-auto">/</Kbd>
        </button>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        {/* Sits under the dialog's own 10% overlay: about 20% black in light and 40% in dark, with a stronger blur. */}
        <DialogPortal>
          <DialogOverlay className="supports-backdrop-filter:backdrop-blur-(--glass-blur) dark:bg-background-overlay-dark/60" />
        </DialogPortal>
        <DialogContent
          showCloseButton={false}
          className="top-4 translate-y-0 gap-0 overflow-hidden p-0 shadow-lg sm:top-1/5"
        >
          <DialogTitle className="sr-only">Search</DialogTitle>
          <DialogDescription className="sr-only">Find a page, or open the Figma kit or the code.</DialogDescription>
          <SearchPanel close={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  )
}

/** The window's content. It mounts when search opens, so every search starts empty. */
function SearchPanel({ close }: { close: () => void }) {
  const [query, setQuery] = useState("")
  const router = useRouter()
  const dark = useTheme() === "dark"

  const visit = (url: string) => () => {
    close()
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const actions: Row[] = [
    {
      title: "Open the Figma kit",
      keywords: "Figma, design file, library",
      icon: <FigmaLogo />,
      external: true,
      run: visit("https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY"),
    },
    {
      title: "View the code on GitHub",
      keywords: "GitHub, repository, source",
      icon: <GitHubLogo />,
      external: true,
      run: visit("https://github.com/kaungu/Wright"),
    },
    {
      title: dark ? "Switch to light mode" : "Switch to dark mode",
      keywords: "Theme, dark mode, light mode, appearance",
      icon: dark ? <SunIcon /> : <MoonIcon />,
      run: () => {
        close()
        setTheme(dark ? "light" : "dark")
      },
    },
  ]

  const toRow = (page: (typeof pages)[number]): Row => ({
    title: page.title,
    keywords: page.keywords,
    icon: <NavIcon href={page.href} />,
    run: () => {
      close()
      router.push(page.href)
    },
  })

  const everything: Group[] = [{ title: "Quick actions", rows: actions }]
  for (const page of pages) {
    const last = everything[everything.length - 1]
    if (last.title === page.section) last.rows.push(toRow(page))
    else everything.push({ title: page.section, rows: [toRow(page)] })
  }

  const text = query.trim()
  const results = text ? search(everything, text) : everything
  const empty = results.length === 0
  const groups = empty
    ? [{ title: "Popular pages", rows: popular.flatMap((href) => pages.filter((page) => page.href === href)).map(toRow) }]
    : results

  return (
    <Command shouldFilter={false} loop className="rounded-none! py-0">
      <div className="flex h-13 shrink-0 items-center gap-2 border-b border-border pr-3 pl-5">
        <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
        <CommandPrimitive.Input
          value={query}
          onValueChange={setQuery}
          placeholder="Type a command or search…"
          className="h-full min-w-0 flex-1 bg-transparent text-paragraph-sm text-foreground outline-hidden placeholder:text-muted-foreground"
        />
        <DialogClose render={<FancyButton variant="ghost" size="icon-xs" aria-label="Close search" />}>
          <XIcon className="size-4 text-muted-foreground" />
        </DialogClose>
      </div>
      <CommandList className="max-h-[60svh] scroll-py-2 sm:max-h-104">
        <div role="status">
          {empty && (
            <div className="flex flex-col items-center gap-1 border-b border-border px-5 py-10 text-center">
              <SearchXIcon className="mb-1 size-4 text-muted-foreground" />
              <p className="max-w-full truncate text-label-sm">No results for “{text}”</p>
              <p className="text-paragraph-sm text-muted-foreground">Check the spelling, or try a shorter word.</p>
            </div>
          )}
        </div>
        {groups.map((group, index) => (
          <div key={group.title} role="presentation">
            {index > 0 && <CommandSeparator alwaysRender />}
            <CommandGroup
              heading={group.title}
              className="p-2 **:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:py-2"
            >
              {group.rows.map((row) => (
                <CommandItem
                  key={row.title}
                  value={`${group.title} ${row.title}`}
                  onSelect={row.run}
                  className="h-10 px-3 *:[svg]:text-muted-foreground data-selected:*:[svg]:text-content-brand!"
                >
                  {row.icon}
                  <span className="truncate">{row.title}</span>
                  <CommandShortcut>
                    {row.external ? (
                      <ArrowUpRightIcon className="text-muted-foreground!" />
                    ) : (
                      <ChevronRightIcon className="invisible text-muted-foreground! group-data-selected/command-item:visible" />
                    )}
                  </CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>
          </div>
        ))}
      </CommandList>
      {/* In dark, background-secondary is the same colour as the window, so the bar uses background-primary there. */}
      <div className="flex h-12 shrink-0 items-center gap-4 border-t border-border bg-background-secondary px-3 text-label-sm text-muted-foreground max-sm:hidden dark:bg-background">
        <span className="flex items-center gap-2">
          <span className="flex gap-1">
            <Kbd>
              <ArrowUpIcon aria-label="Up" />
            </Kbd>
            <Kbd>
              <ArrowDownIcon aria-label="Down" />
            </Kbd>
          </span>
          Navigate
        </span>
        <span className="flex items-center gap-2">
          <Kbd>
            <CornerDownLeftIcon aria-label="Enter" />
          </Kbd>
          Select
        </span>
        <span className="ml-auto flex items-center gap-2">
          Close
          <Kbd>Esc</Kbd>
        </span>
      </div>
    </Command>
  )
}

function isTyping(event: KeyboardEvent) {
  const target = event.target as HTMLElement | null
  return !!target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
}
