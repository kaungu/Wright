import { CopyIcon, DownloadIcon, MoreHorizontalIcon, PencilIcon, SendIcon, Trash2Icon } from "lucide-react"

import { FancyButton } from "@/components/ui/fancy-button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function DropdownMenuOverview() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<FancyButton variant="outline" size="icon-sm" aria-label="Invoice actions" />}>
        <MoreHorizontalIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <PencilIcon />
            Edit
            <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CopyIcon />
            Duplicate
          </DropdownMenuItem>
          <DropdownMenuItem>
            <SendIcon />
            Send reminder
          </DropdownMenuItem>
          <DropdownMenuItem>
            <DownloadIcon />
            Download PDF
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Trash2Icon />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
