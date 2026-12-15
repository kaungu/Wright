import { ArrowUpIcon, PaperclipIcon } from "lucide-react"

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group"

export default function InputGroupWithTextarea() {
  return (
    <InputGroup className="max-w-96">
      <InputGroupTextarea placeholder="Ask, search or write…" aria-label="Message" />
      <InputGroupAddon align="block-end">
        <InputGroupButton size="icon-xs" aria-label="Attach">
          <PaperclipIcon />
        </InputGroupButton>
        <InputGroupText className="ml-auto">0 / 2,000</InputGroupText>
        <InputGroupButton size="icon-xs" variant="default" aria-label="Send">
          <ArrowUpIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
