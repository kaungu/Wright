import { collection, shortName } from "~/lib/tokens"

function dims(prefix: string) {
  return collection("2. Dimensions")
    .variables.filter((t) => t.name.startsWith(prefix) && typeof t.values[0] === "number")
    .map((t) => ({ ...t, value: t.values[0] as number }))
    .sort((a, b) => a.value - b.value)
}

/** The spacing scale as bars, each with its token, value and Tailwind step. */
export function SpacingScale() {
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-border">
      {dims("1 · Spacing/").map((t) => (
        <div key={t.id} className="grid grid-cols-[9rem_4rem_minmax(0,1fr)] items-center gap-4 border-b border-border px-4 py-2.5 last:border-b-0">
          <span className="text-label-sm">{shortName(t.name)}</span>
          <span className="font-mono text-paragraph-xs text-muted-foreground">
            {t.value}px
          </span>
          <span className="flex items-center gap-3">
            <span className="h-4 rounded-xs bg-background-brand" style={{ width: t.value }} />
            <code className="font-mono text-label-xs text-muted-foreground">p-{t.value / 4}</code>
          </span>
        </div>
      ))}
    </div>
  )
}

/** The radius scale as tiles. */
export function RadiusScale() {
  const classes: Record<string, string> = {
    "radius-none": "rounded-none",
    "radius-xs": "rounded-xs",
    "radius-sm": "rounded-sm",
    "radius-md": "rounded-md",
    "radius-lg": "rounded-lg",
    "radius-xl": "rounded-xl",
    "radius-2xl": "rounded-2xl",
    "radius-full": "rounded-full",
  }
  return (
    <div className="my-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
      {dims("4 · Radius/").map((t) => {
        const name = shortName(t.name)
        return (
          <div key={t.id} className="rounded-xl border border-border p-4">
            <div className={`size-16 border-2 border-foreground/80 bg-background-secondary ${classes[name]}`} />
            <p className="mt-4 text-label-sm">{name}</p>
            <p className="mt-1 font-mono text-label-xs text-muted-foreground">
              {t.value === 9999 ? "full" : `${t.value}px`} · {classes[name]}
            </p>
          </div>
        )
      })}
    </div>
  )
}

/** Border widths and content widths: plain tables of token → value. */
export function DimensionTable({ prefix }: { prefix: string }) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-left">
        <thead className="bg-background-secondary">
          <tr className="border-b border-border">
            <th className="px-4 py-3 text-label-sm">Token</th>
            <th className="px-4 py-3 text-label-sm">Value</th>
            <th className="px-4 py-3 text-label-sm">Code</th>
          </tr>
        </thead>
        <tbody>
          {dims(prefix).map((t) => (
            <tr key={t.id} className="border-b border-border last:border-b-0">
              <td className="px-4 py-3 text-label-sm">{shortName(t.name)}</td>
              <td className="px-4 py-3 font-mono text-paragraph-xs text-muted-foreground">{t.value}px</td>
              <td className="px-4 py-3 font-mono text-paragraph-xs text-muted-foreground">{t.code}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
