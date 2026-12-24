"use client"

import * as React from "react"

import { FancyButton } from "@/components/ui/fancy-button"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

export default function PopoverAnchor() {
  const toolbar = React.useRef<HTMLDivElement>(null)

  return (
    <div ref={toolbar} className="flex w-full max-w-md items-center justify-between gap-4 rounded-lg border border-border bg-background p-2 pl-4">
      <span className="text-label-sm">Invoices</span>
      <Popover>
        <PopoverTrigger render={<FancyButton variant="outline" size="xs" />}>View totals</PopoverTrigger>
        <PopoverContent anchor={toolbar} align="start" sideOffset={8}>
          <PopoverHeader>
            <PopoverTitle>This month</PopoverTitle>
            <PopoverDescription>12 invoices sent, 9 paid. It lines up with the bar, not the button.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </div>
  )
}
