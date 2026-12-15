import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"

export default function ButtonGroupSplit() {
  return (
    <ButtonGroup>
      <Button variant="secondary">Merge pull request</Button>
      <ButtonGroupSeparator />
      <Button variant="secondary" size="icon-sm" aria-label="More merge options">
        <ChevronDownIcon />
      </Button>
    </ButtonGroup>
  )
}
