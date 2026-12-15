import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"

export default function ItemSizes() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {([
        ["default", "Default · 16 padding"],
        ["sm", "Small · 12 padding"],
        ["xs", "Extra small · 12 × 8 padding"],
      ] as const).map(([size, label]) => (
        <Item key={size} variant="outline" size={size}>
          <ItemMedia variant="image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/demo/mesh-4.svg" alt="" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{label}</ItemTitle>
            <ItemDescription>Lindiwe Ndlovu · Product designer</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </div>
  )
}
