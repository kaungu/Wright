import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { nav } from "~/lib/nav"

const all = nav.flatMap((s) => s.groups.flatMap((g) => g.items))

/** Cards for related components, by slug. Pages not written yet show as "Soon". */
export function Related({ slugs }: { slugs: string[] }) {
  const items = slugs.map((slug) => all.find((item) => item.href === `/components/${slug}/`)).filter((i) => !!i)
  return (
    <div className="my-6 grid gap-3 sm:grid-cols-2">
      {items.map((item) => {
        const body = (
          <>
            <span className="flex items-center justify-between text-label-md">
              {item.title}
              {item.soon ? (
                <span className="rounded-sm bg-muted px-1 font-mono text-label-xs text-muted-foreground">Soon</span>
              ) : (
                <ArrowUpRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              )}
            </span>
            <span className="mt-1 text-paragraph-sm text-muted-foreground">{item.description}</span>
          </>
        )
        return item.soon ? (
          <div key={item.href} className="flex flex-col rounded-xl border border-dashed border-border p-4">
            {body}
          </div>
        ) : (
          <Link
            key={item.href}
            href={item.href}
            className="group flex flex-col rounded-xl border border-border p-4 outline-none transition-colors hover:bg-background-secondary focus-visible:ring-3 focus-visible:ring-border-focus-ring"
          >
            {body}
          </Link>
        )
      })}
    </div>
  )
}
