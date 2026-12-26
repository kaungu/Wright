"use client"

import { FancyButton } from "@/components/ui/fancy-button"
import { toast } from "@/components/ui/toast"

const types = [
  { type: undefined, label: "Default", title: "Draft saved", description: "You can come back to it any time." },
  { type: "success", label: "Success", title: "Payment received", description: "KES 12,500 from Acme Ltd." },
  { type: "info", label: "Info", title: "New version available", description: "Reload to get the latest." },
  { type: "warning", label: "Warning", title: "You're almost out of seats", description: "2 of 10 left on your plan." },
  { type: "error", label: "Error", title: "Couldn't send invoice", description: "Check your connection and try again." },
  { type: "loading", label: "Loading", title: "Exporting report…", description: "This can take a minute." },
] as const

export default function ToastTypes() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {types.map((t) => (
        <FancyButton
          key={t.label}
          variant="outline"
          size="xs"
          onClick={() => toast.add({ title: t.title, description: t.description, type: t.type })}
        >
          {t.label}
        </FancyButton>
      ))}
    </div>
  )
}
