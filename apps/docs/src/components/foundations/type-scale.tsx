import { tokens } from "~/lib/tokens"

const sizes: Record<string, string> = { "XX Large": "2xl", "X Large": "xl", Large: "lg", Medium: "md", Small: "sm", "X Small": "xs" }
const groups: Record<string, string> = { Display: "display", Heading: "heading", Label: "label", "Label Strong": "label", Paragraph: "paragraph" }

/** "3.1 Label Strong/Small (14/16)" → the Tailwind class that sets it. */
function classFor(name: string) {
  const [group, rest] = name.replace(/^\d+(\.\d+)?\.?\s*/, "").split("/")
  const size = sizes[rest.replace(/\s*\(.*\)$/, "")]
  const mono = group.startsWith("Mono ")
  const base = groups[group.replace(/^Mono /, "")]
  return `text-${base}-${size}${group.endsWith("Strong") ? "-strong" : ""}${mono ? " font-mono" : ""}`
}

/** Every text style in one family (e.g. "Heading"), set live in its own style, with its numbers. */
export function TypeScale({ family, sample = "The right design system" }: { family: string; sample?: string }) {
  const styles = tokens().textStyles.filter((s) => s.name.replace(/^[\d.]+\s*/, "").split("/")[0] === family)
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-border">
      {styles.map((s) => {
        const cls = classFor(s.name)
        return (
          <div key={s.name} className="grid gap-2 border-b border-border p-4 last:border-b-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center sm:gap-6">
            <div>
              <p className="text-label-sm">{s.name.replace(/^[\d.]+\s*/, "").replace(/\s*\(.*\)$/, "")}</p>
              <p className="mt-1 font-mono text-label-xs text-muted-foreground">
                {s.fontSize}/{s.lineHeight} · {s.fontWeightValue}
              </p>
              <code className="mt-1 block font-mono text-label-xs text-content-brand">{cls}</code>
            </div>
            <p className={`${cls} truncate`}>{sample}</p>
          </div>
        )
      })}
    </div>
  )
}
