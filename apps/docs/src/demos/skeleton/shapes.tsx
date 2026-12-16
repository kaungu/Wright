import { Skeleton } from "@/components/ui/skeleton"

export default function SkeletonShapes() {
  return (
    <div className="grid w-full max-w-lg grid-cols-3 items-end gap-6">
      <div className="flex flex-col items-center gap-3">
        <Skeleton className="w-full" />
        <span className="text-label-xs text-muted-foreground">line</span>
      </div>
      <div className="flex flex-col items-center gap-3">
        <Skeleton shape="block" className="w-full" />
        <span className="text-label-xs text-muted-foreground">block</span>
      </div>
      <div className="flex flex-col items-center gap-3">
        <Skeleton shape="circle" />
        <span className="text-label-xs text-muted-foreground">circle</span>
      </div>
    </div>
  )
}
