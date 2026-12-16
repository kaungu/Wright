import { BookmarkIcon } from "lucide-react"

import { Toggle } from "@/components/ui/toggle"

export default function ToggleOverview() {
  return (
    <Toggle variant="outline" aria-label="Bookmark">
      <BookmarkIcon />
      Bookmark
    </Toggle>
  )
}
