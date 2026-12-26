"use client"

import { FancyButton } from "@/components/ui/fancy-button"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"

const directions = ["down", "up", "left", "right"] as const

export default function DrawerDirections() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {directions.map((d) => (
        <Drawer key={d} swipeDirection={d}>
          <DrawerTrigger render={<FancyButton variant="outline" size="xs" className="capitalize" />}>{d}</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle className="capitalize">Swipe {d} to close</DrawerTitle>
              <DrawerDescription>Drag the panel {d}, press Esc or click outside.</DrawerDescription>
            </DrawerHeader>
            <div className="p-4">
              <div className="h-40 rounded-md bg-muted" />
            </div>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  )
}
