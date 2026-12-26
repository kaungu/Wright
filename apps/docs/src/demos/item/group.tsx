import { PlusIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { FancyButton } from "@/components/ui/fancy-button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemSeparator, ItemTitle } from "@/components/ui/item"

const people = [
  { name: "Amani Wanjiru", email: "amani@aspinax.com", src: "/demo/mesh-1.svg", initials: "AW" },
  { name: "Jo Otieno", email: "jo@aspinax.com", src: "/demo/mesh-2.svg", initials: "JO" },
  { name: "Kofi Mensah", email: "kofi@aspinax.com", src: "/demo/mesh-3.svg", initials: "KM" },
]

export default function ItemGroupDemo() {
  return (
    <ItemGroup className="w-full max-w-md gap-0 rounded-xl border border-border">
      {people.map((p, i) => (
        <div key={p.email} className="contents">
          {i > 0 && <ItemSeparator className="my-0" />}
          <Item size="sm">
            <ItemMedia>
              <Avatar>
                <AvatarImage src={p.src} alt="" />
                <AvatarFallback>{p.initials}</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent className="gap-0.5">
              <ItemTitle>{p.name}</ItemTitle>
              <ItemDescription>{p.email}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <FancyButton variant="ghost" size="icon-sm" aria-label={`Invite ${p.name}`}>
                <PlusIcon />
              </FancyButton>
            </ItemActions>
          </Item>
        </div>
      ))}
    </ItemGroup>
  )
}
