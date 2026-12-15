import { SearchXIcon, TriangleAlertIcon, UsersIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

export default function EmptyTypes() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-3">
      <Empty variant="outline" className="p-6">
        <EmptyHeader>
          <EmptyMedia variant="icon"><UsersIcon /></EmptyMedia>
          <EmptyTitle>No customers yet</EmptyTitle>
          <EmptyDescription>Add one, or import a CSV.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="xs">Add customer</Button>
        </EmptyContent>
      </Empty>
      <Empty variant="outline" className="p-6">
        <EmptyHeader>
          <EmptyMedia variant="icon"><SearchXIcon /></EmptyMedia>
          <EmptyTitle>No results for “acne”</EmptyTitle>
          <EmptyDescription>Check the spelling or try a shorter search.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="xs" variant="outline">Clear search</Button>
        </EmptyContent>
      </Empty>
      <Empty variant="outline" className="p-6">
        <EmptyHeader>
          <EmptyMedia variant="icon"><TriangleAlertIcon /></EmptyMedia>
          <EmptyTitle>Couldn't load payouts</EmptyTitle>
          <EmptyDescription>Something went wrong on our side.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="xs" variant="outline">Try again</Button>
        </EmptyContent>
      </Empty>
    </div>
  )
}
