import { CalendarDaysIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export default function HoverCardOverview() {
  return (
    <p className="text-paragraph-sm text-muted-foreground">
      Approved by{" "}
      <HoverCard>
        <HoverCardTrigger href="#" className="text-foreground underline underline-offset-4">
          Wanjiru Njoroge
        </HoverCardTrigger>
        <HoverCardContent className="flex gap-3">
          <Avatar>
            <AvatarFallback>WN</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1">
            <span className="text-label-sm text-foreground">Wanjiru Njoroge</span>
            <span>Finance lead. Approves payouts over KES 100,000.</span>
            <span className="mt-1 flex items-center gap-1.5 text-paragraph-xs text-muted-foreground">
              <CalendarDaysIcon className="size-3" />
              Joined March 2024
            </span>
          </div>
        </HoverCardContent>
      </HoverCard>{" "}
      on 2 Dec.
    </p>
  )
}
