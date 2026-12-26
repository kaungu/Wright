"use client"

import { FancyButton } from "@/components/ui/fancy-button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const sides = ["top", "right", "bottom", "left"] as const

export default function PopoverPlacement() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {sides.map((side) => (
        <Popover key={side}>
          <PopoverTrigger render={<FancyButton variant="outline" size="xs" className="capitalize" />}>{side}</PopoverTrigger>
          <PopoverContent side={side} className="w-56">
            <p className="text-paragraph-sm text-muted-foreground">Opens on the {side}, and flips if there's no room.</p>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  )
}
