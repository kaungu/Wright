"use client"

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

const files = ["invoice.tsx", "customer.tsx", "payout.tsx", "report.tsx"]

export default function ResizableWithHandle() {
  return (
    <div className="h-56 w-full max-w-lg">
      <ResizablePanelGroup orientation="horizontal" className="rounded-lg border border-border">
        <ResizablePanel defaultSize="30%" minSize="20%" maxSize="50%" collapsible collapsedSize="0%">
          <div className="flex h-full flex-col gap-1 p-3">
            <span className="px-2 pb-1 text-label-xs text-muted-foreground">Files</span>
            {files.map((file, i) => (
              <span key={file} className={`rounded-md px-2 py-1 text-label-sm ${i === 0 ? "bg-muted text-foreground" : "text-muted-foreground"}`}>
                {file}
              </span>
            ))}
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize file list" />
        <ResizablePanel defaultSize="70%" minSize="40%">
          <div className="flex h-full flex-col gap-2 p-4">
            <span className="text-label-sm-strong text-foreground">invoice.tsx</span>
            <div className="h-2 w-3/4 rounded-full bg-muted" />
            <div className="h-2 w-1/2 rounded-full bg-muted" />
            <div className="h-2 w-2/3 rounded-full bg-muted" />
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
