"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { TextAlignStartIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type Heading = { id: string; text: string; level: 2 | 3 }

/** "On this page": the page's h2 and h3 headings, with the one you're reading highlighted. */
export function Toc() {
  const pathname = usePathname()
  const [headings, setHeadings] = useState<Heading[]>([])
  const [active, setActive] = useState<string>("")

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-doc] h2[id], [data-doc] h3[id]")).filter(
      (node) => !node.closest("[data-preview]")
    )
    setHeadings(
      nodes.map((node) => ({
        id: node.id,
        text:
          node.dataset.tocTitle ??
          Array.from(node.childNodes)
            .filter((child) => !(child instanceof HTMLElement && child.getAttribute("aria-hidden")))
            .map((child) => child.textContent)
            .join(""),
        level: node.tagName === "H2" ? 2 : 3,
      }))
    )

    // The active heading is the last one that has scrolled past the top of the reading area.
    function update() {
      const offset = 120
      let current = nodes[0]?.id ?? ""
      for (const node of nodes) {
        if (node.getBoundingClientRect().top - offset <= 0) current = node.id
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = nodes.at(-1)?.id ?? current
      setActive(current)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [pathname])

  if (!headings.length) return <div className="hidden xl:block" />

  return (
    <aside className="hidden xl:block">
      <div className="scrollbar-thin sticky top-[calc(var(--header-height)+2.5rem)] max-h-[calc(100svh-var(--header-height)-5rem)] overflow-y-auto">
        <p className="mb-3 flex items-center gap-2 font-mono text-label-xs tracking-wide text-content-tertiary uppercase">
          <TextAlignStartIcon className="size-3" />
          On this page
        </p>
        <ul className="border-l border-border">
          {headings.map((heading) => (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                className={cn(
                  "-ml-px block border-l py-1.5 text-paragraph-sm transition-colors",
                  heading.level === 3 ? "pl-6" : "pl-3",
                  active === heading.id
                    ? "border-content-brand text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
