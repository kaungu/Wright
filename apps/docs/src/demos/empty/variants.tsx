import { InboxIcon } from "lucide-react"

import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

export default function EmptyVariants() {
  return (
    <div className="grid w-full gap-6 md:grid-cols-2">
      {(["default", "outline"] as const).map((variant) => (
        <div key={variant} className="flex flex-col gap-3">
          <span className="text-label-xs text-muted-foreground">{variant}</span>
          <Empty variant={variant} className="p-8">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <InboxIcon />
              </EmptyMedia>
              <EmptyTitle>Inbox zero</EmptyTitle>
              <EmptyDescription>New messages land here.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </div>
      ))}
    </div>
  )
}
