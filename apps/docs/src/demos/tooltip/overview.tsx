import { DownloadIcon, PrinterIcon, Share2Icon } from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const actions = [
  { label: "Download PDF", icon: DownloadIcon },
  { label: "Print", icon: PrinterIcon },
  { label: "Share link", icon: Share2Icon },
]

export default function TooltipOverview() {
  return (
    <div className="flex gap-2">
      {actions.map(({ label, icon: Icon }) => (
        <Tooltip key={label}>
          <TooltipTrigger render={<FancyButton variant="outline" size="icon-sm" aria-label={label} />}>
            <Icon />
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}
