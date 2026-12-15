"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { findPage, pages } from "~/lib/nav"

/** Previous and next page, in sidebar order. */
export function Pager() {
  const index = findPage(usePathname())
  if (index < 0) return null
  const prev = pages[index - 1]
  const next = pages[index + 1]

  return (
    <nav aria-label="Pages" className="mt-16 grid gap-4 sm:grid-cols-2">
      {prev ? (
        <Link
          href={prev.href}
          className="group flex flex-col gap-1 rounded-xl border border-border p-4 outline-none transition-colors hover:bg-background-secondary focus-visible:ring-3 focus-visible:ring-border-focus-ring"
        >
          <span className="flex items-center gap-1 text-label-xs text-muted-foreground">
            <ArrowLeftIcon className="size-3 transition-transform group-hover:-translate-x-0.5" />
            Previous
          </span>
          <span className="text-label-md">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link
          href={next.href}
          className="group flex flex-col items-end gap-1 rounded-xl border border-border p-4 text-right outline-none transition-colors hover:bg-background-secondary focus-visible:ring-3 focus-visible:ring-border-focus-ring"
        >
          <span className="flex items-center gap-1 text-label-xs text-muted-foreground">
            Next
            <ArrowRightIcon className="size-3 transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="text-label-md">{next.title}</span>
        </Link>
      )}
    </nav>
  )
}
