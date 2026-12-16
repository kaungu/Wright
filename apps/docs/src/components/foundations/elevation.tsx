import { tokens } from "~/lib/tokens"

// Each effect style sits on the surface it was drawn for in Figma.
const surfaces: Record<string, string> = {
  Brand: "bg-background-brand text-content-on-color",
  "Brand featured": "bg-featured-icon-brand-subtle",
  Primary: "bg-primary text-primary-foreground",
  Secondary: "bg-secondary",
  Outline: "bg-background border border-input",
  Destructive: "bg-background-negative text-content-on-color",
  Neutral: "bg-featured-icon-neutral-subtle",
  Inset: "bg-background border border-input",
}

/** "Bevel/Secondary hover" → "shadow-bevel-secondary-hover" */
function shadowClass(name: string) {
  return `shadow-${name.toLowerCase().replace(/\//g, "-").replace(/\s+/g, "-")}`
}

/** Every effect style in a family (Bevel or Skeuo), on its own surface. */
export function EffectGrid({ family }: { family: "Bevel" | "Skeuo" }) {
  const styles = tokens().effectStyles.filter((s) => s.name.startsWith(`${family}/`))
  return (
    <div className="my-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
      {styles.map((s) => {
        const variant = s.name.split("/")[1]
        const surface = surfaces[variant.replace(/ (pressed|hover)$/, "")] ?? "bg-background"
        return (
          <div key={s.name} className="flex flex-col gap-3 rounded-xl border border-border bg-background-secondary p-4">
            <div className={`grid h-16 place-items-center rounded-xl px-2 text-center text-label-sm ${surface} ${shadowClass(s.name)}`}>{variant}</div>
            <code className="font-mono text-label-xs break-all text-muted-foreground">{shadowClass(s.name)}</code>
          </div>
        )
      })}
    </div>
  )
}

/** The two glass utilities over a busy background, so the blur shows. */
export function GlassDemo() {
  return (
    <div className="relative my-6 grid h-64 place-items-center overflow-hidden rounded-2xl border border-border">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,var(--color-brand-400),transparent_40%),radial-gradient(circle_at_80%_70%,var(--color-red-500),transparent_40%),radial-gradient(circle_at_60%_20%,var(--color-yellow-400),transparent_35%)]" />
      <div className="relative flex gap-4">
        <div className="glass grid h-32 w-48 place-items-center rounded-2xl border border-border-translucent text-label-sm">
          glass
        </div>
        <div className="glass-inset grid h-32 w-48 place-items-center rounded-2xl border border-border-translucent text-label-sm">
          glass-inset
        </div>
      </div>
    </div>
  )
}
