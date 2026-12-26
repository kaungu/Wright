import { MinusIcon, PlusIcon } from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"
import { ButtonGroup } from "@/components/ui/button-group"

export default function ButtonGroupOrientation() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <FancyButton variant="outline" size="icon-sm" aria-label="Zoom in">
        <PlusIcon />
      </FancyButton>
      <FancyButton variant="outline" size="icon-sm" aria-label="Zoom out">
        <MinusIcon />
      </FancyButton>
    </ButtonGroup>
  )
}
