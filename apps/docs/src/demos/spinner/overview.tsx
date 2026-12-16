import { Spinner } from "@/components/ui/spinner"

export default function SpinnerOverview() {
  return (
    <div className="flex items-center gap-2 text-paragraph-sm text-muted-foreground">
      <Spinner />
      Loading transactions…
    </div>
  )
}
