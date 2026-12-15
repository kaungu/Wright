import { ShieldCheckIcon } from "lucide-react"

import { FeaturedIcon } from "@/components/ui/featured-icon"

const sizes = [
  { size: "xs", label: "xs · 28" },
  { size: "sm", label: "sm · 36" },
  { size: "md", label: "md · 48" },
  { size: "lg", label: "lg · 56" },
] as const

export default function FeaturedIconSizes() {
  return (
    <div className="flex items-end gap-8">
      {sizes.map((s) => (
        <div key={s.size} className="flex flex-col items-center gap-3">
          <FeaturedIcon data-intent="brand" variant="solid" size={s.size}>
            <ShieldCheckIcon />
          </FeaturedIcon>
          <span className="text-label-xs text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>
  )
}
