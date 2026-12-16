import { SearchIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"

export default function SpinnerInContext() {
  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-4">
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search customers" defaultValue="Acme" />
        <InputGroupAddon align="inline-end">
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <Badge>
        <Spinner className="size-3" />
        Syncing
      </Badge>
    </div>
  )
}
