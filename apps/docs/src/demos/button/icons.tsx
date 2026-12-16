import { ChevronDownIcon, DownloadIcon, PlusIcon, SettingsIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="secondary">
        <DownloadIcon />
        Export
      </Button>
      <Button variant="outline">
        Sort by
        <ChevronDownIcon />
      </Button>
      <Button size="icon-sm" aria-label="New project">
        <PlusIcon />
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="Settings">
        <SettingsIcon />
      </Button>
    </div>
  )
}
