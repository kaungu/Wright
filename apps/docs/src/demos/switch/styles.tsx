import { Switch } from "@/components/ui/switch"

const rows = [
  { label: "Classic", variant: "classic" },
  { label: "Skeuomorphic", variant: "skeuomorphic" },
] as const

export default function SwitchStyles() {
  return (
    <div className="grid grid-cols-[auto_repeat(4,auto)] items-center gap-x-8 gap-y-5">
      <span />
      {["Circle", "Circle, on", "Oval", "Oval, on"].map((h) => (
        <span key={h} className="text-center text-label-xs text-muted-foreground">{h}</span>
      ))}
      {rows.map((r) => (
        <div key={r.variant} className="contents">
          <span className="text-label-xs text-muted-foreground">{r.label}</span>
          <div className="flex justify-center"><Switch variant={r.variant} aria-label={`${r.label} circle`} /></div>
          <div className="flex justify-center"><Switch variant={r.variant} aria-label={`${r.label} circle on`} defaultChecked /></div>
          <div className="flex justify-center"><Switch variant={r.variant} thumb="oval" aria-label={`${r.label} oval`} /></div>
          <div className="flex justify-center"><Switch variant={r.variant} thumb="oval" aria-label={`${r.label} oval on`} defaultChecked /></div>
        </div>
      ))}
    </div>
  )
}
