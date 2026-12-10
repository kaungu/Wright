# Chart

shadcn's Chart (Recharts) in Wright's look, from the Figma kit (Charts page, `Area chart` `637:56` and `Chart tooltip` `636:31` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/chart
```

```tsx
const config = { pnl: { label: "PnL", color: "var(--chart-neutral)" } } satisfies ChartConfig

<ChartContainer config={config} className="aspect-auto h-[270px] w-full">
  <AreaChart data={data}>
    <defs>
      <linearGradient id="fill-pnl" x1="0" y1="0" x2="0" y2="1">
        <stop offset="5%" stopColor="var(--chart-neutral-fill-top)" />
        <stop offset="95%" stopColor="var(--chart-neutral-start)" stopOpacity={0} />
      </linearGradient>
      <linearGradient id="line-pnl" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="var(--chart-neutral-start)" />
        <stop offset="100%" stopColor="var(--chart-neutral)" />
      </linearGradient>
    </defs>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
    <ChartTooltip content={<ChartTooltipContent indicator="line" color="var(--color-pnl)" />} />
    <Area dataKey="pnl" type="natural" stroke="url(#line-pnl)" strokeWidth={2} fill="url(#fill-pnl)"
      activeDot={{ r: 4, fill: "var(--color-pnl)", strokeWidth: 2 }} />
  </AreaChart>
</ChartContainer>
```

| Figma | Code |
|---|---|
| Area chart Color Neutral · Gain · Loss | the Chart tokens in `ChartConfig` and the gradients: `chart-neutral-start` → `chart-neutral` (fill `chart-neutral-fill-top` fading out in `chart-neutral-start`), `chart-positive`, `chart-negative` |
| Line 2px, gradient left to right; wash top to bottom (5% → 95%), fading out in its own colour | `strokeWidth={2}` with the two `linearGradient`s above; the wash ends on the series colour at `stopOpacity={0}` |
| Grid: border-opaque, dashed 2 4 | `<CartesianGrid vertical={false} />`; the colour and dash come from `ChartContainer` |
| X axis ticks: 4. Paragraph/X Small, content-secondary | from `ChartContainer` |
| Hover: border-opaque cursor, 8px dot in the series colour with a 2px background-elevated ring | from `ChartContainer` and `activeDot={{ r: 4 }}` |
| Chart tooltip: radius-lg, background-primary, 1px Chart/chart-grid border, Shadow/LG, padding 6 / 10, gap 6 | `ChartTooltipContent` |
| Label 3. Label/X Small · Name content-secondary · Value Mono Label/X Small | `text-label-xs`, `text-muted-foreground`, `font-mono text-label-xs tabular-nums` |
| Indicator line (4 × 16) · dot (10) | `indicator="line" \| "dot"` |

End the wash on the series colour at `stopOpacity={0}` (`chart-neutral-start`, `chart-positive` or `chart-negative`), not on the `-fill-bottom` token. That token's code syntax mixes the colour at 0% with `transparent`, which CSS resolves to transparent black, and an SVG gradient fades towards that black, so the wash turns grey on its way down. Figma keeps the colour all the way and only drops the alpha.

Pass `color` to `ChartTooltipContent` when the series stroke is a gradient: the key otherwise takes the stroke, which is a `url(#…)`. With the line indicator and one series, the label stays above the row as in Figma (shadcn nests it beside a full-height line). Checked against Figma: 0 mismatches.

Not in this item: Figma's **PnL chart card** wraps the chart in a Card, which Wright has not designed yet. It can follow once Card exists.
