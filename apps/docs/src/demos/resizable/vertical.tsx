"use client"

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { Pane } from "./pane"

export default function ResizableVertical() {
  return (
    <div className="h-50 w-full max-w-md">
      <ResizablePanelGroup orientation="vertical" className="rounded-lg border border-border">
        <ResizablePanel defaultSize="25%">
          <Pane label="Header" />
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize="75%">
          <Pane label="Content" />
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
