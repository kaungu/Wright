import { SearchIcon } from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export default function KbdInContext() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <InputGroup className="w-64">
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search…" aria-label="Search" />
        <InputGroupAddon align="inline-end">
          <Kbd>/</Kbd>
        </InputGroupAddon>
      </InputGroup>
      <Tooltip>
        <TooltipTrigger render={<FancyButton variant="outline" size="sm" />}>Save</TooltipTrigger>
        <TooltipContent>
          Save draft{" "}
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>S</Kbd>
          </KbdGroup>
        </TooltipContent>
      </Tooltip>
    </div>
  )
}
