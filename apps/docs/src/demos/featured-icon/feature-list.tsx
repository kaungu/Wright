import { BellRingIcon, LockKeyholeIcon, ZapIcon } from "lucide-react"

import { FeaturedIcon } from "@/components/ui/featured-icon"

const features = [
  { icon: ZapIcon, title: "Instant transfers", text: "Money moves in seconds, any time of day." },
  { icon: LockKeyholeIcon, title: "Bank-grade security", text: "Two-factor sign-in and encrypted storage." },
  { icon: BellRingIcon, title: "Smart alerts", text: "Know the moment a bill is due or a price moves." },
]

export default function FeaturedIconFeatureList() {
  return (
    <div className="grid w-full gap-6 sm:grid-cols-3">
      {features.map((f) => (
        <div key={f.title} className="flex flex-col gap-3">
          <FeaturedIcon variant="outline" size="sm">
            <f.icon />
          </FeaturedIcon>
          <div className="flex flex-col gap-1">
            <span className="text-label-sm">{f.title}</span>
            <span className="text-paragraph-sm text-muted-foreground">{f.text}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
