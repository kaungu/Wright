import { FancyButton } from "@/components/ui/fancy-button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"

export default function ButtonGroupWithText() {
  return (
    <ButtonGroup>
      <ButtonGroupText>Page 2 of 12</ButtonGroupText>
      <FancyButton variant="outline">Previous</FancyButton>
      <FancyButton variant="outline">Next</FancyButton>
    </ButtonGroup>
  )
}
