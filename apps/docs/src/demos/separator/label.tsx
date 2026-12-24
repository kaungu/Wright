import { FancyButton } from "@/components/ui/fancy-button"
import { Separator } from "@/components/ui/separator"

export default function SeparatorLabel() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <FancyButton variant="outline">Continue with Google</FancyButton>
      <Separator label="or" />
      <FancyButton>Continue with email</FancyButton>
    </div>
  )
}
