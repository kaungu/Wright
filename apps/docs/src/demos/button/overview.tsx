import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonOverview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="secondary">Cancel</Button>
      <Button>
        Continue
        <ArrowRightIcon />
      </Button>
    </div>
  )
}
