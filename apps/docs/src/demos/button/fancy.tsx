import { Button } from "@/components/ui/button"
import { FancyButton } from "@/components/ui/fancy-button"

export default function ButtonFancy() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button>Default</Button>
        <Button variant="brand">Brand</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="destructive">Destructive</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <FancyButton>Default</FancyButton>
        <FancyButton variant="brand">Brand</FancyButton>
        <FancyButton variant="secondary">Secondary</FancyButton>
        <FancyButton variant="destructive">Destructive</FancyButton>
      </div>
    </div>
  )
}
