import { HeartIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonShapes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="secondary">Rectangle</Button>
      <Button variant="secondary" shape="pill">
        Pill
      </Button>
      <Button variant="secondary" size="icon-sm" aria-label="Like">
        <HeartIcon />
      </Button>
      <Button variant="secondary" size="icon-sm" shape="pill" aria-label="Like">
        <HeartIcon />
      </Button>
    </div>
  )
}
