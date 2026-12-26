import { ReceiptTextIcon } from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

export default function EmptyOverview() {
  return (
    <Empty variant="outline" className="max-w-lg">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ReceiptTextIcon />
        </EmptyMedia>
        <EmptyTitle>No invoices yet</EmptyTitle>
        <EmptyDescription>Create your first invoice and send it to a customer. It'll show up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <FancyButton>Create invoice</FancyButton>
      </EmptyContent>
    </Empty>
  )
}
