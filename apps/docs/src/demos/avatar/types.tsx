import { UserIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function AvatarTypes() {
  return (
    <div className="flex items-end gap-8">
      <div className="flex flex-col items-center gap-3">
        <Avatar size="md">
          <AvatarImage src="/demo/mesh-2.svg" alt="Jo Otieno" />
          <AvatarFallback>JO</AvatarFallback>
        </Avatar>
        <span className="text-label-xs text-muted-foreground">Image</span>
      </div>
      <div className="flex flex-col items-center gap-3">
        <Avatar size="md">
          <AvatarFallback>JO</AvatarFallback>
        </Avatar>
        <span className="text-label-xs text-muted-foreground">Initials</span>
      </div>
      <div className="flex flex-col items-center gap-3">
        <Avatar size="md">
          <AvatarFallback>
            <UserIcon />
          </AvatarFallback>
        </Avatar>
        <span className="text-label-xs text-muted-foreground">Icon</span>
      </div>
    </div>
  )
}
