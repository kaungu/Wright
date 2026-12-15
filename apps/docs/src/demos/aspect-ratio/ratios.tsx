import { AspectRatio } from "@/components/ui/aspect-ratio"

const ratios = [
  { label: "16:9", value: 16 / 9, src: "/demo/mesh-1.svg" },
  { label: "4:3", value: 4 / 3, src: "/demo/mesh-2.svg" },
  { label: "1:1", value: 1, src: "/demo/mesh-3.svg" },
  { label: "9:16", value: 9 / 16, src: "/demo/mesh-4.svg" },
]

export default function AspectRatioRatios() {
  return (
    <div className="grid w-full grid-cols-4 items-end gap-4">
      {ratios.map((r) => (
        <div key={r.label} className="flex flex-col gap-2">
          <AspectRatio ratio={r.value} className="rounded-lg bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.src} alt="" className="size-full rounded-lg object-cover" />
          </AspectRatio>
          <span className="text-center text-label-xs text-muted-foreground">{r.label}</span>
        </div>
      ))}
    </div>
  )
}
