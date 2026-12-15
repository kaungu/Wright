import { FileTextIcon } from "lucide-react"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

const files = ["statement-nov.pdf", "statement-dec.pdf", "tax-2026.pdf"]

export default function ContextMenuFiles() {
  return (
    <div className="flex w-full max-w-sm flex-col divide-y divide-border rounded-lg border border-border">
      {files.map((file) => (
        <ContextMenu key={file}>
          <ContextMenuTrigger className="flex items-center gap-3 px-4 py-3 text-label-sm data-popup-open:bg-accent">
            <FileTextIcon className="size-4 text-muted-foreground" />
            {file}
          </ContextMenuTrigger>
          <ContextMenuContent className="w-44">
            <ContextMenuItem>Open</ContextMenuItem>
            <ContextMenuItem>Download</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      ))}
    </div>
  )
}
