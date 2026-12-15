import type { Meta, StoryObj } from "@storybook/react-vite"
import { ImageIcon } from "lucide-react"

import { AspectRatio } from "../../../registry/base/aspect-ratio/aspect-ratio"
import { figmaUrl } from "./grid"

const ratios = { "16:9": 16 / 9, "4:3": 4 / 3, "1:1": 1, "9:16": 9 / 16 } as const
type Ratio = keyof typeof ratios
const widths: Record<Ratio, string> = { "16:9": "w-96", "4:3": "w-96", "1:1": "w-96", "9:16": "w-45" }

/** shadcn's docs example as Figma draws it: a background-tertiary tile with radius-lg and an image icon. */
function Example({ ratio }: { ratio: Ratio }) {
  return (
    <div className={widths[ratio]}>
      <AspectRatio ratio={ratios[ratio]} className="flex items-center justify-center rounded-lg bg-muted">
        <ImageIcon className="size-6 text-muted-foreground" />
      </AspectRatio>
    </div>
  )
}

const meta = {
  title: "Components/Aspect Ratio",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2514:2475") },
    docs: {
      description: {
        component: `shadcn's Aspect Ratio from the Figma kit (Aspect ratios page, AspectRatio 2514:2475, Ratio 16:9 | 4:3 | 1:1 | 9:16). It only keeps the shape; the tile look (background-tertiary, radius-lg) is the docs example's className. Put an image, video or map inside. Install with \`npx shadcn add kaungu/Wright/aspect-ratio\`. [Open in Figma](${figmaUrl("2514:2475")})`,
      },
    },
  },
  args: { ratio: "16:9" },
  argTypes: { ratio: { control: "inline-radio", options: Object.keys(ratios), description: "Figma Ratio" } },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** Figma's four ratios: 384 wide (9:16 at 180 × 320). */
export const Ratios: Story = {
  render: () => (
    <div className="flex flex-wrap items-start gap-6">
      {(Object.keys(ratios) as Ratio[]).map((r) => (
        <div key={r} className="flex flex-col gap-2">
          <p className="text-label-sm-strong text-foreground">{r}</p>
          <Example ratio={r} />
        </div>
      ))}
    </div>
  ),
}
