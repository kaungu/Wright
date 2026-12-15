"use client"

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { Pane } from "./pane"

export default function ResizableOverview() {
  return (
    <div className="h-50 w-full max-w-md">
      <ResizablePanelGroup orientation="horizontal" className="rounded-lg border border-border">
        <ResizablePanel defaultSize="50%">
          <Pane label="One" />
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize="50%">
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize="25%">
              <Pane label="Two" />
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize="75%">
              <Pane label="Three" />
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
