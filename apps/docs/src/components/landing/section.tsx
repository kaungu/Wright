import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Reveal } from "~/lib/motion"

/** One part of the landing page. */
export function Section({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn("relative px-4 pt-16 sm:px-8 lg:pt-20", className)}>
      {children}
    </section>
  )
}

/** The small label over a heading. */
export function Chip({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Badge variant="outline" size="md">
      {icon}
      {children}
    </Badge>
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
