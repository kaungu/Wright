import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export default function HoverCardPreview() {
  return (
    <p className="max-w-sm text-paragraph-sm text-muted-foreground">
      This payout covers{" "}
      <HoverCard>
        <HoverCardTrigger href="#" className="text-foreground underline underline-offset-4">
          INV-0142
        </HoverCardTrigger>
        <HoverCardContent side="top" className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-label-sm text-foreground">INV-0142</span>
            <span className="tabular-nums">KES 48,000</span>
          </div>
          <img src="/demo/mesh-3.svg" alt="" className="h-20 w-full rounded-md object-cover" />
          <span>Website redesign, phase 2, for Acme Ltd.</span>
        </HoverCardContent>
      </HoverCard>{" "}
      and two smaller invoices.
    </p>
  )
}
