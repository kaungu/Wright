import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { FancyButton } from "@/components/ui/fancy-button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

export default function EmptyAvatar() {
  return (
    <Empty className="max-w-lg">
      <EmptyHeader>
        <EmptyMedia>
          <AvatarGroup>
            <Avatar><AvatarFallback>WN</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>KO</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>AM</AvatarFallback></Avatar>
          </AvatarGroup>
        </EmptyMedia>
        <EmptyTitle>Invite your team</EmptyTitle>
        <EmptyDescription>Share the workspace so others can send invoices and approve payouts.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <FancyButton variant="outline">Invite people</FancyButton>
      </EmptyContent>
    </Empty>
  )
}
