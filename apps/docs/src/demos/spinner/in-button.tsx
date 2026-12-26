import { FancyButton } from "@/components/ui/fancy-button"
import { Spinner } from "@/components/ui/spinner"

export default function SpinnerInButton() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <FancyButton disabled>
        <Spinner />
        Saving
      </FancyButton>
      <FancyButton variant="outline" disabled>
        <Spinner />
        Loading
      </FancyButton>
      <FancyButton variant="brand" size="md" disabled>
        <Spinner />
        Paying KES 4,500
      </FancyButton>
    </div>
  )
}
