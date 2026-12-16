"use client"

import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"

export default function ProgressFormats() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Progress value={30} aria-label="Profile complete" className="w-full" />
      <Progress value={7} max={10} className="w-full">
        <ProgressLabel>Seats used</ProgressLabel>
        <ProgressValue>{(_, value) => `${value} of 10`}</ProgressValue>
      </Progress>
    </div>
  )
}
