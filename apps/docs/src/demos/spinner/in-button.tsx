import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function SpinnerInButton() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button disabled>
        <Spinner />
        Saving
      </Button>
      <Button variant="outline" disabled>
        <Spinner />
        Loading
      </Button>
      <Button variant="brand" size="md" disabled>
        <Spinner />
        Paying KES 4,500
      </Button>
    </div>
  )
}
