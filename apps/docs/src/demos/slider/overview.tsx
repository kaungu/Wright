import { Slider } from "@/components/ui/slider"

export default function SliderOverview() {
  return <Slider defaultValue={[60]} max={100} step={1} aria-label="Volume" className="max-w-72" />
}
