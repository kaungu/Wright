import { ArchiveIcon, ClockIcon, FlagIcon } from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"
import { ButtonGroup } from "@/components/ui/button-group"

export default function ButtonGroupOverview() {
  return (
    <ButtonGroup>
      <FancyButton variant="outline">
        <ArchiveIcon />
        Archive
      </FancyButton>
      <FancyButton variant="outline">
        <FlagIcon />
        Report
      </FancyButton>
      <FancyButton variant="outline">
        <ClockIcon />
        Snooze
      </FancyButton>
    </ButtonGroup>
  )
}
