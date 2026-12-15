import { ExternalLinkIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"

export type PageLink = { label: string; href: string }

/** Eyebrow, title, lead and the page's links (Figma, source, Base UI), like AlignUI's header. */
export function PageHeader({
  eyebrow,
  title,
  description,
  status,
  links = [],
  aliases,
}: {
  eyebrow?: string
  title: string
  description: string
  status?: string
  links?: PageLink[]
  aliases?: string
}) {
  return (
    <header className="mb-10 border-b border-dashed border-border pb-8">
      {eyebrow && <p className="mb-2 text-label-sm text-content-brand">{eyebrow}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-heading-lg">{title}</h1>
        {status && <Badge variant="outline">{status}</Badge>}
      </div>
      <p className="mt-3 max-w-[36rem] text-paragraph-lg text-muted-foreground">{description}</p>
      {aliases && (
        <p className="mt-4 text-paragraph-sm text-muted-foreground">
          <span className="text-label-sm text-foreground">Also called </span>
          {aliases}
        </p>
      )}
      {links.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-background-secondary px-2 font-mono text-label-xs text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-border-focus-ring"
            >
              {link.label}
              <ExternalLinkIcon className="size-3" />
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
