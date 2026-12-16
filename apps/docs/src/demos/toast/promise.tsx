"use client"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

function exportReport() {
  return new Promise<string>((resolve) => setTimeout(() => resolve("report-dec.pdf"), 2000))
}

export default function ToastPromise() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.promise(exportReport(), {
          loading: { title: "Exporting report…", description: "This can take a minute." },
          success: (file: string) => ({ title: "Report ready", description: `${file} is in Downloads.` }),
          error: () => ({ title: "Export failed", description: "Try again in a moment." }),
        })
      }
    >
      Export report
    </Button>
  )
}
