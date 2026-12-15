import Link from "next/link"

/** The Wright mark and wordmark, with the release stage. */
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-border-focus-ring">
      <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground shadow-bevel-primary">
        <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
          <path
            d="M1.75 3.5 4.5 12.5 8 6l3.5 6.5 2.75-9"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="text-label-lg-strong tracking-tight">Wright</span>
      <span className="rounded-md border border-border px-1.5 py-0.5 max-sm:hidden font-mono text-label-xs text-muted-foreground">
        Alpha
      </span>
    </Link>
  )
}
