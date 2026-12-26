"use client"

import { Badge, BadgeDot } from "@/components/ui/badge"
import { FancyButton } from "@/components/ui/fancy-button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const lines = [
  ["Customer", "Acme Ltd"],
  ["Issued", "2 Dec 2026"],
  ["Due", "16 Dec 2026"],
  ["Amount", "KES 48,000"],
]

export default function SheetOverview() {
  return (
    <Sheet>
      <SheetTrigger render={<FancyButton variant="outline" />}>View invoice</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>INV-0142</SheetTitle>
          <SheetDescription>Website redesign, phase 2.</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-4 px-4">
          <Badge data-intent="warning" className="self-start">
            <BadgeDot />
            Pending
          </Badge>
          <dl className="flex flex-col divide-y divide-border">
            {lines.map(([k, v]) => (
              <div key={k} className="flex justify-between py-3 text-paragraph-sm">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <SheetFooter>
          <FancyButton>Send reminder</FancyButton>
          <SheetClose render={<FancyButton variant="outline" />}>Close</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
