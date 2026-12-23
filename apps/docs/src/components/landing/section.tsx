import { cn } from "@/lib/utils"

/** The four handles Figma draws on a selected frame, on the corners where a section meets the box. */
function Handles() {
  return (
    <div aria-hidden="true" className="max-xl:hidden">
      <span className="absolute -top-1 -left-1 z-10 size-2 border border-content-tertiary bg-background" />
      <span className="absolute -top-1 -right-1 z-10 size-2 border border-content-tertiary bg-background" />
    </div>
  )
}

/** One band of the landing page: a full-width line on top, handles on its corners. */
export function Section({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn("relative border-t border-border", className)}>
      <Handles />
      {children}
    </section>
  )
}

export function SectionHeading({
  title,
  children,
  action,
}: {
  title: string
  children: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6 px-6 pt-20 pb-12 sm:px-12">
      <div className="max-w-140">
        <h2 className="text-heading-lg text-balance">{title}</h2>
        <p className="mt-4 text-paragraph-lg text-pretty text-muted-foreground">{children}</p>
      </div>
      {action}
    </div>
  )
}
