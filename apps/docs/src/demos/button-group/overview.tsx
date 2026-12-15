import { ArchiveIcon, ClockIcon, FlagIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export default function ButtonGroupOverview() {
  return (
    <ButtonGroup>
      <Button variant="outline">
        <ArchiveIcon />
        Archive
      </Button>
      <Button variant="outline">
        <FlagIcon />
        Report
      </Button>
      <Button variant="outline">
        <ClockIcon />
        Snooze
      </Button>
    </ButtonGroup>
  )
}
