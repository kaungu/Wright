import { Switch } from "@/components/ui/switch"

export default function SwitchSizes() {
  return (
    <div className="flex items-end gap-10">
      {(["default", "sm"] as const).map((size) => (
        <div key={size} className="flex flex-col items-center gap-3">
          <Switch size={size} defaultChecked aria-label={`Size ${size}`} />
          <span className="text-label-xs text-muted-foreground">{size === "default" ? "Default · 32 × 18" : "Small · 24 × 14"}</span>
        </div>
      ))}
    </div>
  )
}
