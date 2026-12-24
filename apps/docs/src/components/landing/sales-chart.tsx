"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const config = { sales: { label: "Sales", color: "var(--background-brand)" } } satisfies ChartConfig

/** The sales card's chart. In its own file so the page can load without the chart library. */
export default function SalesChart({ data }: { data: { label: string; sales: number }[] }) {
  return (
    <ChartContainer config={config} className="aspect-auto h-36 w-full">
      <BarChart data={data} margin={{ left: 0, right: 0, top: 8, bottom: 0 }} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
