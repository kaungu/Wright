import type { Meta, StoryObj } from "@storybook/react-vite"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "../../../registry/base/chart/chart"
import { Grid, figmaUrl } from "./grid"

const data = [
  { month: "May", pnl: 120 },
  { month: "Jun", pnl: 186 },
  { month: "Jul", pnl: 142 },
  { month: "Aug", pnl: 268 },
  { month: "Sep", pnl: 510 },
  { month: "Oct", pnl: 437 },
]

// Figma's Area chart Color property, as Chart tokens: line (start to end), fill (the top stop, then the colour it fades
// out in) and the tooltip key. The fade stop is the series colour at stopOpacity 0, as Figma draws it: the
// -fill-bottom tokens resolve to transparent black in CSS, and SVG gradients mix towards that black (a grey wash).
const colours = {
  Neutral: {
    line: ["var(--chart-neutral-start)", "var(--chart-neutral)"],
    fill: ["var(--chart-neutral-fill-top)", "var(--chart-neutral-start)"],
    key: "var(--chart-neutral)",
  },
  Gain: {
    line: ["var(--chart-positive)", "var(--chart-positive)"],
    fill: ["var(--chart-positive-fill-top)", "var(--chart-positive)"],
    key: "var(--chart-positive)",
  },
  Loss: {
    line: ["var(--chart-negative)", "var(--chart-negative)"],
    fill: ["var(--chart-negative-fill-top)", "var(--chart-negative)"],
    key: "var(--chart-negative)",
  },
} as const
type Colour = keyof typeof colours
const colourNames = Object.keys(colours) as Colour[]

/** The Figma "Area chart - Gradient": a 2px gradient line over a fading wash, dashed grid, month ticks. */
function PnlArea({ colour = "Neutral", open = false }: { colour?: Colour; open?: boolean }) {
  const c = colours[colour]
  const id = colour.toLowerCase()
  const config = { pnl: { label: "PnL", color: c.key } } satisfies ChartConfig
  return (
    <ChartContainer config={config} className="aspect-auto h-[270px] w-[480px]">
      <AreaChart data={data} margin={{ left: 0, right: 0, top: 8, bottom: 0 }}>
        <defs>
          <linearGradient id={`fill-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={c.fill[0]} />
            <stop offset="95%" stopColor={c.fill[1]} stopOpacity={0} />
          </linearGradient>
          <linearGradient id={`line-${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={c.line[0]} />
            <stop offset="100%" stopColor={c.line[1]} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip
          {...(open ? { active: true, defaultIndex: 4 } : {})}
          content={<ChartTooltipContent indicator="line" color="var(--color-pnl)" />}
        />
        <Area
          dataKey="pnl"
          type="natural"
          stroke={`url(#line-${id})`}
          strokeWidth={2}
          fill={`url(#fill-${id})`}
          activeDot={{ r: 4, fill: c.key, strokeWidth: 2 }}
          isAnimationActive={false}
        />
      </AreaChart>
    </ChartContainer>
  )
}

const meta = {
  title: "Components/Chart",
  component: PnlArea,
  parameters: {
    design: { type: "figma", url: figmaUrl("637:56") },
    docs: {
      description: {
        component: `shadcn's Chart (Recharts) in Wright's look (Charts page: Area chart 637:56, Chart tooltip 636:31). \`ChartContainer\` styles the axis ticks, the dashed grid and the cursor; \`ChartTooltipContent\` is the Figma tooltip. Series colours come from the Chart tokens: **Neutral** (chart-neutral-start to chart-neutral) for results that shouldn't be judged, **Gain** (chart-positive) and **Loss** (chart-negative) when the sign is the point. Install with \`npx shadcn add kaungu/Wright/chart\`. [Open in Figma](${figmaUrl("637:56")})`,
      },
    },
  },
  argTypes: { colour: { control: "inline-radio", options: colourNames } },
} satisfies Meta<typeof PnlArea>

export default meta
type Story = StoryObj<typeof meta>

/** The gradient area chart. Hover it to see the tooltip. */
export const Playground: Story = {
  args: { colour: "Neutral" },
}

/** Figma's Color property: Neutral, Gain and Loss, with the tooltip open on September. */
export const Colours: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {colourNames.map((colour) => (
        <div key={colour} className="flex flex-col gap-2">
          <p className="text-label-xs text-muted-foreground">{colour}</p>
          <PnlArea colour={colour} open />
        </div>
      ))}
    </div>
  ),
}

/** The tooltip on its own: Indicator line or dot, in each colour. */
export const Tooltip: Story = {
  render: () => (
    <Grid
      rowLabel="Indicator"
      rows={["line", "dot"] as const}
      columnLabel="Color"
      columns={colourNames}
      cell={(indicator, colour) => (
        <ChartContainer
          config={{ pnl: { label: "PnL", color: colours[colour].key } }}
          className="aspect-auto h-[96px] w-[200px]"
        >
          <AreaChart data={data} margin={{ left: 0, right: 0, top: 0, bottom: 0 }}>
            <XAxis dataKey="month" hide />
            <ChartTooltip
              active
              defaultIndex={4}
              cursor={false}
              content={<ChartTooltipContent indicator={indicator} color="var(--color-pnl)" />}
            />
            <Area dataKey="pnl" stroke="none" fill="none" activeDot={false} isAnimationActive={false} />
          </AreaChart>
        </ChartContainer>
      )}
    />
  ),
}
