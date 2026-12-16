import { Slider } from "@/components/ui/slider"

export default function SliderStates() {
  return (
    <div className="grid w-full max-w-96 gap-6">
      <div className="grid gap-2">
        <span className="text-label-xs text-muted-foreground">Default</span>
        <Slider defaultValue={[40]} aria-label="Default" />
      </div>
      <div className="grid gap-2">
        <span className="text-label-xs text-muted-foreground">Range</span>
        <Slider defaultValue={[25, 75]} aria-label="Range" />
      </div>
      <div className="grid gap-2">
        <span className="text-label-xs text-muted-foreground">Disabled</span>
        <Slider defaultValue={[40]} disabled aria-label="Disabled" />
      </div>
    </div>
  )
}
