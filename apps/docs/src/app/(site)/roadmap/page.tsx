import type { Metadata } from "next"
import { ArrowUpRightIcon } from "lucide-react"

import { Badge, BadgeDot } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Section } from "~/components/landing/section"
import { links } from "~/lib/links"
import { roadmap, type RoadmapItem } from "~/lib/roadmap"

export const metadata: Metadata = {
  title: "Roadmap",
  description: "What's done, what's in progress and what comes next for Wright, up to version 1.0.",
}

function ItemCard({ item }: { item: RoadmapItem }) {
  const external = item.href?.startsWith("http")
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>
          <h3>{item.title}</h3>
        </CardTitle>
        {item.href && (
          <CardAction>
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label={`Open: ${item.title}`}
              className="-my-1"
              render={<a href={item.href} {...(external && { target: "_blank", rel: "noreferrer" })} />}
              nativeButton={false}
            >
              <ArrowUpRightIcon />
            </Button>
          </CardAction>
        )}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4 text-muted-foreground">
        <p className="text-pretty">{item.text}</p>
        <div className="mt-auto flex items-center justify-between gap-2">
          <Badge>{item.area}</Badge>
          {item.when && <span className="font-mono text-label-xs tabular-nums">{item.when}</span>}
        </div>
      </CardContent>
    </Card>
  )
}

export default function RoadmapPage() {
  return (
    <>
      <div className="flex flex-col items-center px-6 pt-20 pb-20 text-center sm:pt-24">
        <h1 className="text-display-xs text-balance sm:text-display-md">The road to version 1.0</h1>
        <p className="mt-6 max-w-140 text-paragraph-lg text-balance text-muted-foreground">
          Wright is in alpha. This is what's done, what's being worked on and what comes next.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            size="md"
            render={<a href={links.issues} target="_blank" rel="noreferrer" />}
            nativeButton={false}
          >
            Suggest something
          </Button>
          <Button
            variant="outline"
            size="md"
            render={<a href={links.changelog} target="_blank" rel="noreferrer" />}
            nativeButton={false}
          >
            See the changelog
          </Button>
        </div>
      </div>
      <Section className="pt-0 lg:pt-0">
        <div className="site-frame grid overflow-hidden rounded-[1.75rem] lg:grid-cols-3">
          {roadmap.map((column) => (
            <section
              key={column.title}
              aria-label={column.title}
              className="border-site-line p-4 not-first:border-t sm:p-6 lg:not-first:border-t-0 lg:not-first:border-l"
            >
              <div className="mb-4 flex h-8 items-center justify-between">
                <h2>
                  <Badge data-intent={column.intent} size="sm">
                    <BadgeDot />
                    {column.title}
                  </Badge>
                </h2>
                <span className="font-mono text-label-sm text-muted-foreground tabular-nums">{column.items.length}</span>
              </div>
              <div className="flex flex-col gap-4">
                {column.items.map((item) => (
                  <ItemCard key={item.title} item={item} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </Section>
    </>
  )
}
