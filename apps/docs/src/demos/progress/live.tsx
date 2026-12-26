"use client"

import * as React from "react"

import { FancyButton } from "@/components/ui/fancy-button"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"

export default function ProgressLive() {
  const [value, setValue] = React.useState(0)
  const [running, setRunning] = React.useState(false)

  React.useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setValue((v) => {
        const next = Math.min(100, v + Math.ceil(Math.random() * 12))
        if (next === 100) setRunning(false)
        return next
      })
    }, 400)
    return () => clearInterval(id)
  }, [running])

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-4">
      <Progress value={value} className="w-full">
        <ProgressLabel>{value === 100 ? "Import complete" : "Importing 1,240 transactions"}</ProgressLabel>
        <ProgressValue />
      </Progress>
      <FancyButton
        variant="outline"
        size="xs"
        onClick={() => {
          setValue(0)
          setRunning(true)
        }}
        disabled={running}
      >
        {value === 0 ? "Start import" : "Run again"}
      </FancyButton>
    </div>
  )
}
