import { ChevronDownIcon } from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"

export default function ButtonGroupSplit() {
  return (
    <ButtonGroup>
      <FancyButton variant="secondary">Merge pull request</FancyButton>
      <ButtonGroupSeparator />
      <FancyButton variant="secondary" size="icon-sm" aria-label="More merge options">
        <ChevronDownIcon />
      </FancyButton>
    </ButtonGroup>
  )
}
