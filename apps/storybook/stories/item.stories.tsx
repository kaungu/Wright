import type { Meta, StoryObj } from "@storybook/react-vite"
import { BadgeCheckIcon, ChevronRightIcon, InboxIcon } from "lucide-react"

import { FancyButton } from "@/fancy-button/fancy-button"

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "../../../registry/base/item/item"
import { Grid, figmaUrl } from "./grid"

type Variant = "default" | "outline" | "muted"
type Size = "default" | "sm" | "xs"
type Args = {
  variant: Variant
  size: Size
  title: string
  description: string
  showMedia: boolean
  showDescription: boolean
  showActions: boolean
  showHeader: boolean
  showFooter: boolean
}

const sizeName = (v: string) =>
  ({ default: "Default", sm: "Small · sm", xs: "Extra small · xs", outline: "Outline", muted: "Muted" })[v] ?? v

/** Figma's Item: the shadcn "Basic Item", with every Show property. */
function Example(a: Args) {
  return (
    <Item variant={a.variant} size={a.size} className="w-96">
      {a.showHeader && (
        <ItemHeader>
          <span className="text-label-sm text-foreground">Design System</span>
        </ItemHeader>
      )}
      {a.showMedia && (
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
      )}
      <ItemContent>
        <ItemTitle>{a.title}</ItemTitle>
        {a.showDescription && <ItemDescription>{a.description}</ItemDescription>}
      </ItemContent>
      {a.showActions && (
        <ItemActions>
          <FancyButton variant="outline">Action</FancyButton>
        </ItemActions>
      )}
      {a.showFooter && (
        <ItemFooter>
          <span className="text-paragraph-sm text-muted-foreground">Last updated 2 hours ago</span>
        </ItemFooter>
      )}
    </Item>
  )
}

const meta = {
  title: "Components/Item",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2470:2049") },
    docs: {
      description: {
        component: `The Item from the Figma kit (Items page: Item 2470:2049, Item.Media 2470:1866, Item.Group 2484:2526, Item.Separator 2470:2163): shadcn's Item with Wright tokens. Padding and gaps sit on the 4 grid (Ryan, 14 Dec): Default 16, Small 12, Extra small 12 × 8, and a group spaces its items 16, 12 or 8 apart to match. Outline draws its border-opaque line inside the edge, so every variant is the same size. Label/Small titles, Paragraph/Small descriptions (X Small at xs), 16 icons or 40/32/24 images. Install with \`npx shadcn add kaungu/Wright/item\`. [Open in Figma](${figmaUrl("2470:2049")})`,
      },
    },
  },
  args: {
    variant: "outline",
    size: "default",
    title: "Basic Item",
    description: "A simple item with title and description.",
    showMedia: true,
    showDescription: true,
    showActions: true,
    showHeader: false,
    showFooter: false,
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "outline", "muted"], description: "Figma Variant" },
    size: { control: "inline-radio", options: ["default", "sm", "xs"], description: "Figma Size" },
    title: { control: "text", description: "Figma Title" },
    description: { control: "text", description: "Figma Description" },
    showMedia: { control: "boolean", description: "Figma Show media" },
    showDescription: { control: "boolean", description: "Figma Show description" },
    showActions: { control: "boolean", description: "Figma Show actions" },
    showHeader: { control: "boolean", description: "Figma Show header" },
    showFooter: { control: "boolean", description: "Figma Show footer" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** Figma's Variant × Size grid. */
export const Variants: Story = {
  render: (args) => (
    <Grid
      rowLabel="Variant"
      rows={["default", "outline", "muted"] as const}
      columnLabel="Size"
      columns={["default", "sm", "xs"] as const}
      name={sizeName}
      cell={(variant, size) => <Example {...args} variant={variant} size={size} />}
    />
  ),
}

/** Image media at each size (40, 32, 24), radius-sm. */
export const Image: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["default", "sm", "xs"] as const).map((size) => (
        <Item key={size} variant="outline" size={size} className="w-96">
          <ItemMedia variant="image">
            <div className="size-full bg-linear-to-br from-chart-1 to-chart-3" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Midnight City Lights</ItemTitle>
            <ItemDescription>Neon Dreams · 3:45</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </div>
  ),
}

/** Figma Item.Group Size: the gap follows the items inside (16, 12, 8). */
export const Group: Story = {
  render: () => (
    <Grid
      rowLabel=""
      rows={["group"] as const}
      columnLabel="Size"
      columns={["default", "sm", "xs"] as const}
      name={(v) => (v === "group" ? "" : sizeName(v))}
      cell={(_, size) => (
        <ItemGroup className="w-96">
          {["Item 1", "Item 2", "Item 3"].map((title, i) => (
            <Item key={title} variant="outline" size={size}>
              <ItemMedia variant="icon">
                <InboxIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{title}</ItemTitle>
                <ItemDescription>{["First", "Second", "Third"][i]} item with icon.</ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      )}
    />
  ),
}

/** Item.Separator: 8 above and below. */
export const WithSeparator: Story = {
  render: () => (
    <ItemGroup className="w-96">
      <Item>
        <ItemContent>
          <ItemTitle>Item 1</ItemTitle>
          <ItemDescription>First item in the group.</ItemDescription>
        </ItemContent>
      </Item>
      <ItemSeparator />
      <Item>
        <ItemContent>
          <ItemTitle>Item 2</ItemTitle>
          <ItemDescription>Second item in the group.</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
}

/** A link item, as in shadcn's demo: hover background-tertiary, the Wright focus ring. */
export const Link: Story = {
  render: () => (
    <Item variant="outline" size="sm" className="w-96" render={<a href="#" />}>
      <ItemMedia>
        <BadgeCheckIcon className="size-5" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Your profile has been verified.</ItemTitle>
      </ItemContent>
      <ItemActions>
        <ChevronRightIcon className="size-4" />
      </ItemActions>
    </Item>
  ),
}
