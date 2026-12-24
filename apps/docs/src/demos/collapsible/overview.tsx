import { ChevronsUpDownIcon } from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

function Row({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex items-center justify-between rounded-md border border-border px-4 py-2">
      <span className="text-paragraph-sm text-muted-foreground">{title}</span>
      <span className="text-label-sm text-foreground">{text}</span>
    </div>
  )
}

export default function CollapsibleOverview() {
  return (
    <Collapsible className="flex w-88 flex-col gap-2">
      <div className="flex items-center justify-between gap-4 px-4">
        <h4 className="text-label-sm-strong text-foreground">Order #4189</h4>
        <CollapsibleTrigger render={<FancyButton variant="ghost" size="icon-sm" />}>
          <ChevronsUpDownIcon />
          <span className="sr-only">Show order details</span>
        </CollapsibleTrigger>
      </div>
      <Row title="Status" text="Shipped" />
      <CollapsibleContent className="flex flex-col gap-2">
        <Row title="Shipping address" text="100 Market St, Nairobi" />
        <Row title="Items" text="2 × Studio headphones" />
      </CollapsibleContent>
    </Collapsible>
  )
}
