import { InboxIcon } from "lucide-react"

import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"

export default function ItemVariants() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {(["default", "outline", "muted"] as const).map((v) => (
        <Item key={v} variant={v}>
          <ItemMedia variant="icon">
            <InboxIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle className="capitalize">{v}</ItemTitle>
            <ItemDescription>
              {v === "default" ? "No edge; for lists inside a card or menu." : v === "outline" ? "A border-opaque line; stands alone on the page." : "A background-tertiary wash; for grouped or secondary rows."}
            </ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </div>
  )
}
