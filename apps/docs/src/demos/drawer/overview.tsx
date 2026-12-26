"use client"

import * as React from "react"

import { FancyButton } from "@/components/ui/fancy-button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

const times = ["As soon as possible", "Today, 2 – 4 PM", "Today, 4 – 6 PM", "Tomorrow morning"]

export default function DrawerOverview() {
  const [time, setTime] = React.useState(times[0])
  return (
    <Drawer>
      <DrawerTrigger render={<FancyButton variant="outline" />}>Pick a delivery time</DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto flex w-full max-w-sm flex-col gap-4">
          <DrawerHeader>
            <DrawerTitle>Pick a delivery time</DrawerTitle>
            <DrawerDescription>We'll prepare your order for the time you choose.</DrawerDescription>
          </DrawerHeader>
          <RadioGroup value={time} onValueChange={(v) => setTime(v as string)} className="px-4">
            {times.map((t, i) => (
              <div key={t} className="flex items-center gap-3">
                <RadioGroupItem value={t} id={`drawer-time-${i}`} />
                <Label htmlFor={`drawer-time-${i}`}>{t}</Label>
              </div>
            ))}
          </RadioGroup>
          <DrawerFooter>
            <DrawerClose render={<FancyButton />}>Confirm</DrawerClose>
            <DrawerClose render={<FancyButton variant="outline" />}>Cancel</DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
