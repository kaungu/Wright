import ChartArea from "~/demos/chart/area"

export default function ChartColours() {
  return (
    <div className="grid w-full gap-6 sm:grid-cols-3">
      {(["neutral", "gain", "loss"] as const).map((c) => (
        <div key={c} className="flex flex-col gap-2">
          <span className="text-label-xs text-muted-foreground capitalize">{c}</span>
          <ChartArea colour={c} className="h-32 w-full" />
        </div>
      ))}
    </div>
  )
}
