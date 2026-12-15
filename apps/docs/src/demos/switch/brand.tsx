import { Switch } from "@/components/ui/switch"

export default function SwitchBrand() {
  return (
    <div className="flex items-center gap-8">
      <div className="flex flex-col items-center gap-3">
        <Switch defaultChecked aria-label="Default theme" />
        <span className="text-label-xs text-muted-foreground">Default</span>
      </div>
      <div className="flex flex-col items-center gap-3">
        <Switch theme="brand" defaultChecked aria-label="Brand theme" />
        <span className="text-label-xs text-muted-foreground">Brand</span>
      </div>
      <div className="flex flex-col items-center gap-3">
        <Switch theme="brand" variant="skeuomorphic" defaultChecked aria-label="Brand skeuomorphic" />
        <span className="text-label-xs text-muted-foreground">Brand, skeuomorphic</span>
      </div>
    </div>
  )
}
