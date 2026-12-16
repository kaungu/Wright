import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

const works = [
  { title: "Dawn", by: "Mesh 1", src: "/demo/mesh-1.svg" },
  { title: "Tide", by: "Mesh 2", src: "/demo/mesh-2.svg" },
  { title: "Ember", by: "Mesh 3", src: "/demo/mesh-3.svg" },
  { title: "Moss", by: "Mesh 4", src: "/demo/mesh-4.svg" },
  { title: "Dusk", by: "Mesh 1", src: "/demo/mesh-1.svg" },
]

export default function ScrollAreaHorizontal() {
  return (
    <ScrollArea className="w-96 rounded-md border border-border whitespace-nowrap">
      <div className="flex w-max gap-4 p-4">
        {works.map((work, i) => (
          <figure key={i} className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={work.src} alt={`${work.title}, abstract artwork`} className="h-40 w-32 rounded-md object-cover" />
            <figcaption className="pt-2 text-label-xs text-muted-foreground">
              <span className="text-foreground">{work.title}</span> · {work.by}
            </figcaption>
          </figure>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
