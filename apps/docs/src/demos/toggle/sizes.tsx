import { StarIcon } from "lucide-react"

import { Toggle } from "@/components/ui/toggle"

export default function ToggleSizes() {
  return (
    <div className="flex items-center gap-3">
      {(["sm", "default", "lg"] as const).map((size) => (
        <Toggle key={size} variant="outline" size={size} aria-label={`Star, ${size}`}>
          <StarIcon />
          Star
        </Toggle>
      ))}
    </div>
  )
}
