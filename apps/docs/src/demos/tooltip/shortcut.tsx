import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Toggle } from "@/components/ui/toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const marks = [
  { label: "Bold", key: "B", icon: BoldIcon },
  { label: "Italic", key: "I", icon: ItalicIcon },
  { label: "Underline", key: "U", icon: UnderlineIcon },
]

export default function TooltipShortcut() {
  return (
    <div className="flex gap-1">
      {marks.map(({ label, key, icon: Icon }) => (
        <Tooltip key={label}>
          <TooltipTrigger render={<Toggle aria-label={label} />}>
            <Icon />
          </TooltipTrigger>
          <TooltipContent>
            {label}
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>{key}</Kbd>
            </KbdGroup>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}
