import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

const releases = Array.from({ length: 24 }, (_, i) => `v0.${24 - i}.0`)

export default function ScrollAreaOverview() {
  return (
    <ScrollArea className="h-72 w-48 rounded-md border border-border">
      <div className="p-4">
        <h4 className="mb-4 text-label-sm-strong text-foreground">Releases</h4>
        {releases.map((tag, i) => (
          <div key={tag}>
            {i > 0 && <Separator className="my-2" />}
            <span className="text-paragraph-sm text-foreground">{tag}</span>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
