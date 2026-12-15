import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function ButtonLoading() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button disabled>
        <Spinner />
        Saving
      </Button>
      <Button variant="secondary" disabled>
        <Spinner />
        Loading
      </Button>
    </div>
  )
}
