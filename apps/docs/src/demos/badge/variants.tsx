import { Badge } from "@/components/ui/badge"

const intents = ["neutral", "brand", "success", "warning", "danger"] as const
const variants = ["subtle", "solid", "outline"] as const

export default function BadgeVariants() {
  return (
    <div className="grid grid-cols-[auto_repeat(5,auto)] items-center gap-x-4 gap-y-4">
      <span />
      {intents.map((i) => (
        <span key={i} className="text-center text-label-xs text-muted-foreground capitalize">{i}</span>
      ))}
      {variants.map((v) => (
        <div key={v} className="contents">
          <span className="text-label-xs text-muted-foreground capitalize">{v}</span>
          {intents.map((i) => (
            <div key={i} className="flex justify-center">
              <Badge variant={v} data-intent={i} className="capitalize">{i}</Badge>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
