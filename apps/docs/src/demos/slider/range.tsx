"use client"

import * as React from "react"

import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

const fmt = (n: number) => `KES ${n.toLocaleString("en-KE")}`

export default function SliderRange() {
  const [value, setValue] = React.useState<number[]>([2000, 7500])
  return (
    <div className="flex w-full max-w-80 flex-col gap-3">
      <div className="flex items-center justify-between">
        <Label id="price-label">Price</Label>
        <span className="font-mono text-paragraph-xs text-muted-foreground tabular-nums">
          {fmt(value[0])} – {fmt(value[1])}
        </span>
      </div>
      <Slider
        aria-labelledby="price-label"
        value={value}
        onValueChange={(v) => setValue(v as number[])}
        min={0}
        max={10000}
        step={500}
      />
    </div>
  )
}
