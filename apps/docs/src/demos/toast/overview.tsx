"use client"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function ToastOverview() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.add({
          title: "Invoice sent",
          description: "Acme Ltd will get it by email.",
          type: "success",
          actionProps: { children: "Undo", onClick: () => toast.add({ title: "Invoice unsent" }) },
        })
      }
    >
      Send invoice
    </Button>
  )
}
