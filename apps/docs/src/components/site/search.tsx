"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { SearchIcon } from "lucide-react"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { nav } from "~/lib/nav"

/** ⌘K search over every page, built from Wright's own Command component. */
export function Search({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !isTyping(event))) {
        event.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  return (
    <>
      {compact ? (
        <Button variant="ghost" size="icon-sm" aria-label="Search" onClick={() => setOpen(true)}>
          <SearchIcon />
        </Button>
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
      <CommandDialog open={open} onOpenChange={setOpen} title="Search" description="Find a page">
        <CommandInput placeholder="Find a component or foundation…" />
        <CommandList>
          <CommandEmpty>Nothing matches.</CommandEmpty>
          {nav.flatMap((section) =>
            section.groups.map((group) => (
              <CommandGroup key={section.title + group.title} heading={group.title || section.title}>
                {group.items.map((item) => (
                  <CommandItem
                    key={item.href}
                    value={`${item.title} ${item.description ?? ""}`}
                    disabled={item.soon}
                    onSelect={() => {
                      setOpen(false)
                      router.push(item.href)
                    }}
                  >
                    <span>{item.title}</span>
                    <span className="truncate text-muted-foreground">{item.soon ? "Soon" : item.description}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ))
          )}
        </CommandList>
      </CommandDialog>
    </>
  )
}

function isTyping(event: KeyboardEvent) {
  const target = event.target as HTMLElement | null
  return !!target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
}
