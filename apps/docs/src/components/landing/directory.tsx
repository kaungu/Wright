import Link from "next/link"

import { pages } from "~/lib/nav"

/** Every component by name, A to Z, linked to its page. */
export function Directory() {
  const components = pages
    .filter((page) => page.href.startsWith("/components/"))
    .sort((a, b) => a.title.localeCompare(b.title))

  return (
    <ul className="grid grid-cols-2 border-t border-border px-3 py-6 sm:grid-cols-3 sm:px-9 md:grid-cols-4 lg:grid-cols-5">
      {components.map((page) => (
        <li key={page.href}>
          <Link
            href={page.href}
            className="flex h-10 items-center rounded-lg px-3 text-label-sm text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-border-focus-ring"
          >
            {page.title}
          </Link>
        </li>
      ))}
    </ul>
  )
}
