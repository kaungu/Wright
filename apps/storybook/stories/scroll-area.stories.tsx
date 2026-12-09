import type { Meta, StoryObj } from "@storybook/react-vite"
import { Fragment } from "react"

import { ScrollArea, ScrollBar } from "../../../registry/base/scroll-area/scroll-area"
import { Separator } from "../../../registry/base/separator/separator"
import { figmaUrl } from "./grid"

const tags = Array.from({ length: 50 }, (_, i) => `v1.2.0-beta.${50 - i}`)
const markets = ["BTC 5m", "ETH 5m", "SOL 15m", "BTC 1h", "ETH 4h", "XRP 15m"]

const meta = {
  title: "Components/Scroll area",
  component: ScrollArea,
  parameters: {
    design: { type: "figma", url: figmaUrl("2216:1372") },
    docs: {
      description: {
        component: `The Scroll area from the Figma kit (Scroll areas page: ScrollArea 2216:1372, ScrollArea.Scrollbar 2216:1315): shadcn's Base UI Scroll Area, a 10px scrollbar with a rounded border-opaque thumb. What scrolls is free (a slot in Figma). Install with \`npx shadcn add kaungu/Wright/scroll-area\`. [Open in Figma](${figmaUrl("2216:1372")})`,
      },
    },
  },
} satisfies Meta<typeof ScrollArea>

export default meta
type Story = StoryObj<typeof meta>

/** Figma's Orientation=vertical: a list of tags. */
export const Vertical: Story = {
  render: () => (
    <ScrollArea className="h-72 w-48 rounded-md border border-border">
      <div className="flex flex-col gap-4 p-4">
        <h4 className="text-label-sm text-foreground">Tags</h4>
        <div className="flex flex-col gap-2">
          {tags.map((tag, i) => (
            <Fragment key={tag}>
              {i > 0 && <Separator />}
              <div className="text-paragraph-sm text-foreground">{tag}</div>
            </Fragment>
          ))}
        </div>
      </div>
    </ScrollArea>
  ),
}

/** Figma's Orientation=horizontal: a row of cards with a horizontal scrollbar. */
export const Horizontal: Story = {
  render: () => (
    <ScrollArea className="w-96 rounded-md border border-border">
      <div className="flex w-max gap-4 p-4">
        {markets.map((m) => (
          <div key={m} className="flex h-20 w-30 flex-col gap-1 rounded-md border border-border bg-muted p-3">
            <span className="text-label-sm text-foreground">{m}</span>
            <span className="text-paragraph-xs text-muted-foreground">Up 0.52</span>
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}
