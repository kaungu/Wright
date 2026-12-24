import { cn } from "@/lib/utils"
import { Reveal } from "~/lib/motion"

/** One part of the landing page. Its place is where the rulers start their line from. */
export function Section({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} data-ruler-stop className={cn("relative px-4 pt-16 sm:px-8 lg:pt-20", className)}>
      {children}
    </section>
  )
}

/** The small raised label over a heading. */
export function Chip({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="site-raised-sm inline-flex h-8 items-center gap-2 rounded-[0.625rem] pr-3 pl-2.5 text-label-sm [&_svg]:size-4 [&_svg]:text-content-brand">
      {icon}
      {children}
    </span>
  )
}

/** A part's label, its heading on two lines and one line under it. Bold words in the text stand out. */
export function SectionHeading({
  icon,
  label,
  title,
  children,
}: {
  icon: React.ReactNode
  label: string
  title: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Reveal className="mx-auto flex max-w-180 flex-col items-center text-center">
      <Chip icon={icon}>{label}</Chip>
      <h2 className="mt-6 text-heading-lg text-balance sm:text-heading-2xl">{title}</h2>
      <p className="mt-4 max-w-140 text-paragraph-md text-balance text-muted-foreground sm:text-paragraph-lg [&_b]:text-label-md [&_b]:text-foreground sm:[&_b]:text-label-lg">
        {children}
      </p>
    </Reveal>
  )
}
