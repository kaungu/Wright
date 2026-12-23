"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRightIcon, LayoutDashboardIcon, PanelsTopLeftIcon, SparklesIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AiScene } from "~/components/landing/scene-ai"
import { DashboardScene } from "~/components/landing/scene-dashboard"
import { WebsiteScene } from "~/components/landing/scene-website"
import { FigmaLogo } from "~/components/site/nav-icons"
import { installation, links } from "~/lib/links"

const uses = [
  { value: "dashboards", label: "Dashboards", word: "dashboards", icon: LayoutDashboardIcon, Scene: DashboardScene },
  { value: "websites", label: "Websites", word: "websites", icon: PanelsTopLeftIcon, Scene: WebsiteScene },
  { value: "ai", label: "AI products", word: "AI products", icon: SparklesIcon, Scene: AiScene },
]

/**
 * The word in the headline, drawn as a selected layer in Figma: an outline, four handles and its size.
 * Changing it retypes the word, unless the visitor asked for less motion.
 */
function SelectedWord({ word }: { word: string }) {
  const [shown, setShown] = useState(word)
  const [size, setSize] = useState<string>()
  const box = useRef<HTMLSpanElement>(null)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(word)
      return
    }
    let length = 1
    setShown(word.slice(0, length))
    const id = setInterval(() => {
      length++
      setShown(word.slice(0, length))
      if (length >= word.length) clearInterval(id)
    }, 40)
    return () => clearInterval(id)
  }, [word])

  // Its real size on this screen, as Figma shows under a selection.
  useEffect(() => {
    const node = box.current
    if (!node) return
    const observer = new ResizeObserver(() => setSize(`${node.offsetWidth} × ${node.offsetHeight}`))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <span ref={box} className="relative inline-block px-2 text-content-brand outline-1 outline-ring">
      {shown}
      {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-right-1 -bottom-1"].map((corner) => (
        <span key={corner} className={`absolute size-2 border border-ring bg-background ${corner}`} />
      ))}
      <span className="absolute top-full left-1/2 mt-2 h-5 -translate-x-1/2 rounded-xs bg-background-brand px-1 py-0.5 font-mono text-label-xs tracking-normal whitespace-nowrap text-content-on-color tabular-nums">
        {size}
      </span>
    </span>
  )
}

/** The headline and the live examples under it. Picking a tab changes both. */
export function Hero() {
  const [use, setUse] = useState("dashboards")
  const current = uses.find((u) => u.value === use) ?? uses[0]

  return (
    <>
      <div className="flex flex-col items-center px-6 pt-20 text-center sm:pt-24">
        <h1 className="text-display-xs sm:text-display-md">
          <span className="sr-only">The right design system for dashboards, websites and AI products</span>
          <span aria-hidden="true" className="flex flex-col items-center gap-2">
            <span className="text-balance">The right design system</span>
            <span className="flex items-center gap-2 sm:gap-3">
              for <SelectedWord word={current.word} />
            </span>
          </span>
        </h1>
        <p className="mt-12 max-w-120 text-paragraph-lg text-pretty text-muted-foreground">
          One Figma kit, one set of React components and one set of AI rules, all with the same names. What you
          design is what gets built.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="brand" size="md" render={<Link href={installation} />} nativeButton={false}>
            Get started
            <ArrowRightIcon />
          </Button>
          <Button
            variant="outline"
            size="md"
            render={<a href={links.figma} target="_blank" rel="noreferrer" />}
            nativeButton={false}
          >
            <FigmaLogo />
            Open in Figma
          </Button>
        </div>
        <p className="mt-5 text-paragraph-sm text-muted-foreground">Free and open source. In alpha until v1.0.</p>
      </div>

      <Tabs value={use} onValueChange={(value) => setUse(String(value))} className="mt-16 gap-0">
        <div className="flex justify-center border-t border-border px-6 py-3">
          <TabsList aria-label="See Wright used for">
            {uses.map(({ value, label, icon: Icon }) => (
              <TabsTrigger key={value} value={value} className="px-3">
                <Icon className="max-sm:hidden" />
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {uses.map(({ value, Scene }) => (
          <TabsContent
            key={value}
            value={value}
            className="border-t border-border bg-background-secondary p-4 sm:p-6"
          >
            <Scene />
          </TabsContent>
        ))}
      </Tabs>
    </>
  )
}
