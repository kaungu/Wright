"use client"

import { useEffect, useState } from "react"
import { ChevronsLeftRightIcon, MoonIcon, SunIcon, TrendingUpIcon } from "lucide-react"
import { animate, motion } from "motion/react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge, BadgeDot } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Window } from "~/components/landing/window"
import { brands } from "~/components/site/theme-controls"
import { ease, useReducedMotion, useScene } from "~/lib/motion"
import { cn } from "@/lib/utils"

const bars = [38, 52, 44, 66, 58, 80, 72, 94]
const team = [
  { name: "Amani Wanjiru", src: "/demo/mesh-1.svg", intent: "success", status: "Online" },
  { name: "Jo Otieno", src: "/demo/mesh-2.svg", intent: "warning", status: "Away" },
  { name: "Kofi Mensah", src: "/demo/mesh-3.svg", intent: "neutral", status: "Offline" },
] as const

function Board({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={cn("grid h-full content-center gap-5 bg-background-secondary p-6 dark:bg-background text-foreground lg:grid-cols-[1.25fr_1fr] lg:p-12", className)} style={style}>
      <Card>
        <CardHeader>
          <CardDescription>Orders this week</CardDescription>
          <CardTitle className="text-heading-lg tabular-nums">1,284</CardTitle>
          <CardAction>
            <Badge data-intent="success">
              <TrendingUpIcon />
              12%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="flex h-44 items-end gap-2.5">
          {bars.map((height, i) => (
            <span
              key={i}
              className="flex-1 rounded-md bg-muted transition-colors duration-slow"
              style={{ height: `${height}%`, ...(i > 4 && { background: "var(--brand-sheen-start)" }) }}
            />
          ))}
        </CardContent>
        <CardFooter className="gap-2">
          <Button variant="brand" className="flex-1">
            See all orders
          </Button>
          <Button variant="outline">Share</Button>
        </CardFooter>
      </Card>
      <Card className="max-lg:hidden">
        <CardHeader>
          <CardTitle>Who's around</CardTitle>
          <CardDescription>Three people can see this page.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-4">
          {team.map((person, i) => (
            <div key={person.name} className="flex flex-col gap-4">
              {i > 0 && <Separator />}
              <span className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={person.src} alt="" />
                  <AvatarFallback>W</AvatarFallback>
                </Avatar>
                <span className="flex-1 text-label-sm">{person.name}</span>
                <Badge data-intent={person.intent}>
                  <BadgeDot />
                  {person.status}
                </Badge>
              </span>
            </div>
          ))}
        </CardContent>
        <CardFooter>
          <Button variant="secondary" className="w-full">
            Invite someone
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}

const round = "site-raised-sm flex size-9 items-center justify-center rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-border-focus-ring"

/** One screen in six brand colours, with a line to drag between day and night. */
export function Customise() {
  const { ref, inView } = useScene(0.4)
  const reduced = useReducedMotion()
  const [brand, setBrand] = useState("blue")
  const [split, setSplit] = useState(100)

  // Night slides in the first time the window is on screen.
  useEffect(() => {
    if (!inView) return
    if (reduced) return setSplit(50)
    const controls = animate(100, 50, { duration: 1.4, delay: 0.3, ease, onUpdate: setSplit })
    return () => controls.stop()
  }, [inView, reduced])

  function slideTo(value: number) {
    if (reduced) setSplit(value)
    else animate(split, value, { duration: 0.8, ease, onUpdate: setSplit })
  }

  return (
    <div ref={ref} className="relative mt-12">
      <Window address="Day and night">
        <div data-brand={brand} className="relative h-128 lg:h-136">
          <div inert className="light absolute inset-0">
            <Board />
          </div>
          <div inert className="dark absolute inset-0" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
            <Board />
          </div>
          {/* The range input covers the picture, so the line can be dragged from anywhere or moved with the arrow keys. */}
          <input
            type="range"
            min={0}
            max={100}
            value={split}
            onChange={(event) => setSplit(Number(event.target.value))}
            aria-label="How much of the screen is in light mode"
            className="peer absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
          />
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.08)]" style={{ left: `${split}%` }} />
          <span
            aria-hidden="true"
            className="site-raised light pointer-events-none absolute top-1/2 flex size-11 -translate-1/2 items-center justify-center rounded-full text-foreground ring-border-focus-ring peer-focus-visible:ring-4"
            style={{ left: `${split}%` }}
          >
            <ChevronsLeftRightIcon className="size-5" />
          </span>
        </div>
      </Window>
      <motion.div
        className="site-raised mx-auto mt-5 flex w-fit items-center gap-1 rounded-2xl p-2 xl:absolute xl:top-1/2 xl:-right-5 xl:mt-0 xl:-translate-y-1/2 xl:flex-col"
        role="group"
        aria-label="Try it in another colour"
      >
        {brands.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-label={option.label}
            aria-pressed={brand === option.value}
            onClick={() => setBrand(option.value)}
            className="group flex size-9 items-center justify-center rounded-lg outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-border-focus-ring aria-pressed:bg-accent"
          >
            <span
              className="size-4 rounded-full shadow-[inset_0_1px_1px_rgb(255_255_255/0.4)] transition-transform duration-base group-aria-pressed:scale-125"
              style={{ background: option.swatch }}
            />
          </button>
        ))}
        <span aria-hidden="true" className="m-1 bg-border max-xl:h-6 max-xl:w-px xl:h-px xl:w-6" />
        <button type="button" aria-label="All light" onClick={() => slideTo(100)} className={round}>
          <SunIcon className="size-4" />
        </button>
        <button type="button" aria-label="All dark" onClick={() => slideTo(0)} className={round}>
          <MoonIcon className="size-4" />
        </button>
      </motion.div>
    </div>
  )
}
