"use client"

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const data = [
  { month: "May", pnl: 120 },
  { month: "Jun", pnl: 186 },
  { month: "Jul", pnl: 142 },
  { month: "Aug", pnl: 268 },
  { month: "Sep", pnl: 510 },
  { month: "Oct", pnl: 437 },
]

// The series colour comes from the Chart tokens. Neutral runs from chart-neutral-start to chart-neutral.
// The wash fades out in its own colour (stopOpacity 0), not in the -fill-bottom token, which is transparent black.
const colours = {
  neutral: { line: ["var(--chart-neutral-start)", "var(--chart-neutral)"], fill: ["var(--chart-neutral-fill-top)", "var(--chart-neutral-start)"], key: "var(--chart-neutral)" },
  gain: { line: ["var(--chart-positive)", "var(--chart-positive)"], fill: ["var(--chart-positive-fill-top)", "var(--chart-positive)"], key: "var(--chart-positive)" },
  loss: { line: ["var(--chart-negative)", "var(--chart-negative)"], fill: ["var(--chart-negative-fill-top)", "var(--chart-negative)"], key: "var(--chart-negative)" },
} as const

export default function ChartArea({ colour = "neutral", className = "h-64 w-full" }: { colour?: keyof typeof colours; className?: string }) {
  const c = colours[colour]
  const config = { pnl: { label: "PnL", color: c.key } } satisfies ChartConfig
  return (
    <ChartContainer config={config} className={`aspect-auto ${className}`}>
      <AreaChart data={data} margin={{ left: 0, right: 0, top: 8, bottom: 0 }}>
        <defs>
          <linearGradient id={`fill-${colour}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={c.fill[0]} />
            <stop offset="95%" stopColor={c.fill[1]} stopOpacity={0} />
          </linearGradient>
          <linearGradient id={`line-${colour}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={c.line[0]} />
            <stop offset="100%" stopColor={c.line[1]} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent indicator="line" color="var(--color-pnl)" />} />
        <Area
          dataKey="pnl"
          type="natural"
          stroke={`url(#line-${colour})`}
          strokeWidth={2}
          fill={`url(#fill-${colour})`}
          activeDot={{ r: 4, fill: c.key, strokeWidth: 2 }}
        />
      </AreaChart>
    </ChartContainer>
  )
}
