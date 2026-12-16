import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function AvatarOverview() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="md">
        <AvatarImage src="/demo/mesh-1.svg" alt="Amani Wanjiru" />
        <AvatarFallback>AW</AvatarFallback>
        <AvatarBadge data-intent="success" />
      </Avatar>
      <div className="flex flex-col">
        <span className="text-label-sm">Amani Wanjiru</span>
        <span className="text-paragraph-xs text-muted-foreground">Online</span>
      </div>
    </div>
  )
}
