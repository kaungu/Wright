"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Label } from "@/components/ui/label"

const shown = ["Paid", "Overdue", "Draft"]
const hidden = ["Scheduled", "Refunded", "Void"]

function Option({ name }: { name: string }) {
  const id = `status-${name.toLowerCase()}`
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={id} />
      <Label htmlFor={id}>{name}</Label>
    </div>
  )
}

export default function CollapsibleMore() {
  const [open, setOpen] = React.useState(false)
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="flex w-56 flex-col gap-3">
      <span className="text-label-sm-strong text-foreground">Status</span>
      {shown.map((name) => <Option key={name} name={name} />)}
      <CollapsibleContent className="flex flex-col gap-3">
        {hidden.map((name) => <Option key={name} name={name} />)}
      </CollapsibleContent>
      <CollapsibleTrigger render={<FancyButton variant="link" size="sm" className="self-start px-0" />}>
        {open ? "Show fewer" : `Show ${hidden.length} more`}
        <ChevronDownIcon className={open ? "rotate-180 transition-transform" : "transition-transform"} />
      </CollapsibleTrigger>
    </Collapsible>
  )
}
