"use client"

import * as React from "react"

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

const total = 12

// Always show the first and last page, the current page and one either side, with ellipses between.
function pages(current: number) {
  const set = new Set([1, total, current - 1, current, current + 1])
  const list = [...set].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
  const out: (number | "gap")[] = []
  list.forEach((p, i) => {
    if (i > 0 && p - list[i - 1] > 1) out.push("gap")
    out.push(p)
  })
  return out
}

export default function PaginationLive() {
  const [page, setPage] = React.useState(5)
  const go = (p: number) => (e: React.MouseEvent) => {
    e.preventDefault()
    setPage(Math.min(total, Math.max(1, p)))
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" onClick={go(page - 1)} aria-disabled={page === 1} className="aria-disabled:pointer-events-none aria-disabled:opacity-50" />
          </PaginationItem>
          {pages(page).map((p, i) =>
            p === "gap" ? (
              <PaginationItem key={`gap-${i}`}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={p}>
                <PaginationLink href="#" isActive={p === page} onClick={go(p)}>
                  {p}
                </PaginationLink>
              </PaginationItem>
            )
          )}
          <PaginationItem>
            <PaginationNext href="#" onClick={go(page + 1)} aria-disabled={page === total} className="aria-disabled:pointer-events-none aria-disabled:opacity-50" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <span className="text-paragraph-sm text-muted-foreground tabular-nums">
        Showing {(page - 1) * 20 + 1}–{Math.min(page * 20, 236)} of 236 invoices
      </span>
    </div>
  )
}
