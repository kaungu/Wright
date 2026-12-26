import { BadgeCheckIcon, ChevronRightIcon } from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"

export default function ItemOverview() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Two-factor authentication</ItemTitle>
          <ItemDescription>Ask for a code from your authenticator app when you sign in.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <FancyButton variant="outline" size="sm">Set up</FancyButton>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm" render={<a href="#item-content" />}>
        <ItemMedia variant="icon">
          <BadgeCheckIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Your profile has been verified.</ItemTitle>
        </ItemContent>
        <ItemActions>
          <ChevronRightIcon className="size-4" />
        </ItemActions>
      </Item>
    </div>
  )
}
