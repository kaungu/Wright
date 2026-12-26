import { FancyButton } from "@/components/ui/fancy-button"
import { ButtonGroup } from "@/components/ui/button-group"

export default function ButtonGroupSizes() {
  return (
    <div className="flex flex-col items-center gap-4">
      {(["xs", "sm", "md"] as const).map((size) => (
        <ButtonGroup key={size}>
          <FancyButton variant="outline" size={size}>Day</FancyButton>
          <FancyButton variant="outline" size={size}>Week</FancyButton>
          <FancyButton variant="outline" size={size}>Month</FancyButton>
        </ButtonGroup>
      ))}
    </div>
  )
}
