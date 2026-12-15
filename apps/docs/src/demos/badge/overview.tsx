import { CheckIcon } from "lucide-react"

import { Badge, BadgeDot } from "@/components/ui/badge"

export default function BadgeOverview() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge data-intent="success">
        <CheckIcon />
        Paid
      </Badge>
      <Badge data-intent="warning">
        <BadgeDot />
        Pending
      </Badge>
      <Badge data-intent="danger">Overdue</Badge>
      <Badge>Draft</Badge>
    </div>
  )
}
