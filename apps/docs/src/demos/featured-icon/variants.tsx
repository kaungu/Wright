import { InboxIcon } from "lucide-react"

import { FeaturedIcon } from "@/components/ui/featured-icon"

const variants = ["outline", "subtle", "solid"] as const
const intents = ["neutral", "brand"] as const

export default function FeaturedIconVariants() {
  return (
    <div className="grid grid-cols-[auto_repeat(3,auto)] items-center gap-x-10 gap-y-5">
      <span />
      {variants.map((v) => (
        <span key={v} className="text-center text-label-xs text-muted-foreground capitalize">{v}</span>
      ))}
      {intents.map((i) => (
        <div key={i} className="contents">
          <span className="text-label-xs text-muted-foreground capitalize">{i}</span>
          {variants.map((v) => (
            <div key={v} className="flex justify-center">
              <FeaturedIcon data-intent={i} variant={v} size="md">
                <InboxIcon />
              </FeaturedIcon>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
