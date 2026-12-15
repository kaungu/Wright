import { AspectRatio } from "@/components/ui/aspect-ratio"

export default function AspectRatioOverview() {
  return (
    <div className="w-full max-w-md">
      <AspectRatio ratio={16 / 9} className="rounded-lg bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/demo/mesh-1.svg" alt="Abstract gradient artwork" className="size-full rounded-lg object-cover" />
      </AspectRatio>
    </div>
  )
}
