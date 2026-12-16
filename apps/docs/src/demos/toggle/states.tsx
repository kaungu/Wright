import { EyeIcon } from "lucide-react"

import { Toggle } from "@/components/ui/toggle"

export default function ToggleStates() {
  return (
    <div className="flex items-center gap-3">
      <Toggle variant="outline">
        <EyeIcon />
        Off
      </Toggle>
      <Toggle variant="outline" defaultPressed>
        <EyeIcon />
        On
      </Toggle>
      <Toggle variant="outline" disabled>
        <EyeIcon />
        Disabled
      </Toggle>
    </div>
  )
}
