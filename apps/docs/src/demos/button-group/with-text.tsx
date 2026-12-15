import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"

export default function ButtonGroupWithText() {
  return (
    <ButtonGroup>
      <ButtonGroupText>Page 2 of 12</ButtonGroupText>
      <Button variant="outline">Previous</Button>
      <Button variant="outline">Next</Button>
    </ButtonGroup>
  )
}
