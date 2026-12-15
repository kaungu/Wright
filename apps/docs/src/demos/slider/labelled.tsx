"use client"

import * as React from "react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

export default function SliderLabelled() {
  const [value, setValue] = React.useState(40)
  return (
    <div className="flex w-full max-w-80 flex-col gap-3">
      <Label htmlFor="opacity-input">Opacity</Label>
      <div className="flex items-center gap-4">
        <Slider
          aria-label="Opacity"
          value={[value]}
          onValueChange={(v) => setValue(Array.isArray(v) ? v[0] : v)}
          max={100}
        />
        <Input
          id="opacity-input"
          type="number"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Math.min(100, Math.max(0, Number(e.target.value) || 0)))}
          className="w-20 shrink-0 tabular-nums"
        />
      </div>
    </div>
  )
}
