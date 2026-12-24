"use client"

import { useState } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"
import { cn } from "@/lib/utils"

export function CopyButton({ value, className, label = "Copy" }: { value: string; className?: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <FancyButton
      variant="ghost"
      size="xs"
      className={cn("text-muted-foreground", className)}
      onClick={async () => {
        await navigator.clipboard.writeText(value)
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      }}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied ? "Copied" : label}
    </FancyButton>
  )
}
