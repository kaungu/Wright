import { aliasLabel, collection, cssVar, shortName } from "~/lib/tokens"

/**
 * The semantic colours in one Figma group (Background, Content, Border…), drawn live from the CSS
 * variables, so the swatches follow light, dark and the brand colour.
 */
export function ColorTable({ group, only }: { group: string; only?: string[] }) {
  const rows = collection("1. Color modes").variables.filter(
    (t) => !t.hidden && t.type === "color" && t.name.startsWith(`Colors/${group}/`) && (!only || only.includes(shortName(t.name)))
  )
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[40rem] text-left">
        <thead className="bg-background-secondary">
          <tr className="border-b border-border">
            <th className="px-4 py-3 text-label-sm">Token</th>
            <th className="px-4 py-3 text-label-sm">Code</th>
            <th className="px-4 py-3 text-label-sm">Light</th>
            <th className="px-4 py-3 text-label-sm">Dark</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => {
            const v = cssVar(t.code)
            return (
              <tr key={t.id} className="border-b border-border last:border-b-0">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="size-8 shrink-0 rounded-lg border border-border shadow-skeuo-inset"
                      style={{ background: t.code }}
                    />
                    <span className="text-label-sm">{shortName(t.name)}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <code className="font-mono text-paragraph-xs text-muted-foreground">{v ? `--${v}` : t.code}</code>
                </td>
                <td className="px-4 py-3 text-paragraph-sm text-muted-foreground">{aliasLabel(t.values[0])}</td>
                <td className="px-4 py-3 text-paragraph-sm text-muted-foreground">{aliasLabel(t.values[1])}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/** A primitive ramp (Neutral, Brand, Red…) as a strip of steps. Brand follows the brand picker. */
export function Ramp({ name }: { name: string }) {
  const steps = collection("Primitives").variables.filter(
    (t) => t.name.startsWith(`Colors/${name}/`) && /^\d+$/.test(t.name.split("/").at(-1)!)
  )
  return (
    <div className="my-4">
      <p className="mb-2 text-label-sm">{name}</p>
      <div className="grid overflow-hidden rounded-xl border border-border" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {steps.map((t) => (
          <div key={t.id} className="flex flex-col">
            <span className="h-14" style={{ background: t.code }} />
            <span className="border-t border-border px-1.5 py-1 font-mono text-label-xs text-muted-foreground">
              {t.name.split("/").at(-1)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
