import { Separator } from "@/components/ui/separator"

export default function SeparatorOverview() {
  return (
    <div className="w-full max-w-sm">
      <div className="flex flex-col gap-1">
        <h4 className="text-label-sm-strong text-foreground">Wright</h4>
        <p className="text-paragraph-sm text-muted-foreground">An open-source design system built on shadcn/ui.</p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-label-sm text-foreground">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Components</span>
        <Separator orientation="vertical" />
        <span>Source</span>
      </div>
    </div>
  )
}
