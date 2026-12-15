import { Skeleton } from "@/components/ui/skeleton"

export default function SkeletonOverview() {
  return (
    <div className="flex w-full max-w-sm items-center gap-3">
      <Skeleton shape="circle" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="w-2/3" />
        <Skeleton className="w-1/3" />
      </div>
    </div>
  )
}
