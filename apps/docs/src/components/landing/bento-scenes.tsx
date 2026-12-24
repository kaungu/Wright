"use client"

import { useEffect, useState } from "react"
import { ArrowUpIcon, BotIcon, CheckIcon, CodeIcon, LayoutListIcon, PaletteIcon, SquareMousePointerIcon, SwatchBookIcon } from "lucide-react"
import { animate, motion } from "motion/react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import { FigmaLogo } from "~/components/site/nav-icons"
import { Emblem } from "~/components/site/logo"
import { ease, pop, rise, slide, stagger, useReducedMotion, useScene, useTyped } from "~/lib/motion"

// The drawings on the landing page's cards, made from Wright's own parts. Each one tells its story once, when it
// comes into view, with the timings of Ebureau's home page.

/* One name, everywhere: the hub drops in, its wires draw themselves, then the four places rise. */

const places = [
  { label: "Figma", tone: "pink", icon: FigmaLogo },
  { label: "React", tone: "blue", icon: CodeIcon },
  { label: "Tokens", tone: "yellow", icon: SwatchBookIcon },
  { label: "AI rules", tone: "green", icon: BotIcon },
]

export function NamesScene() {
  const { ref, inView, state } = useScene()
  return (
    <div ref={ref} className="relative h-62.5 w-115">
      <svg viewBox="0 0 362 96" aria-hidden="true" className="absolute top-13.75 left-12.25 h-24 w-90.5 overflow-visible fill-none">
        <motion.path
          d="M181 1V48M181 48H13C5 48 1 52 1 60V95M181 48H349C357 48 361 52 361 60V95M121 48V95M241 48V95"
          stroke="var(--site-wire)"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: inView ? 1 : 0 }}
          transition={{ duration: 1.1, ease, delay: 0.35 }}
        />
      </svg>
      <div className="absolute inset-x-0 top-0 flex justify-center">
        <motion.div
          className="site-float flex items-center gap-2.5 rounded-full px-5 py-3.5 text-heading-xs"
          variants={pop}
          initial="hidden"
          animate={state}
          custom={0.1}
        >
          <Emblem className="h-3 w-auto text-content-brand" />
          Button
        </motion.div>
      </div>
      {places.map(({ label, tone, icon: Icon }, i) => (
        <motion.div
          key={label}
          className="site-paper absolute top-37.5 flex w-25 flex-col items-center gap-2 rounded-2xl pt-4 pb-3.5 text-paragraph-sm"
          style={{ left: i * 120 }}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease, delay: 0.9 + i * 0.1 }}
        >
          <span data-tone={tone} className="site-chip flex size-9 items-center justify-center rounded-xl [&_svg]:size-5">
            <Icon />
          </span>
          {label}
        </motion.div>
      ))}
    </div>
  )
}

/* Change it once: the rows slide in, blue becomes purple, and the values that follow count up. */

function CountUp({ to, play, delay }: { to: number; play: boolean; delay: number }) {
  const reduced = useReducedMotion()
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!play || reduced) return
    const controls = animate(0, to, { duration: 1.4, delay, ease, onUpdate: (value) => setCount(Math.round(value)) })
    return () => controls.stop()
  }, [play, reduced, to, delay])
  return <span className="tabular-nums">{reduced ? to : count}</span>
}

export function TokenScene() {
  const { ref, inView, state } = useScene()
  const [changed, setChanged] = useState(false)
  useEffect(() => {
    if (!inView) return
    const id = setTimeout(() => setChanged(true), 1100)
    return () => clearTimeout(id)
  }, [inView])

  return (
    <motion.div
      ref={ref}
      data-brand={changed ? "purple" : "blue"}
      className="site-paper flex w-105 flex-col gap-4.5 rounded-[1.25rem] p-5"
      variants={stagger(0.15, 0.1)}
      initial="hidden"
      animate={state}
    >
      <motion.div className="flex items-center gap-3" variants={rise}>
        <span data-tone="yellow" className="site-chip flex size-12 shrink-0 items-center justify-center rounded-xl [&_svg]:size-5">
          <PaletteIcon />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-heading-xs">Brand colour</span>
          <span className="text-paragraph-xs text-muted-foreground">One setting in the Figma kit</span>
        </span>
        <motion.span variants={pop}>
          <Button variant="brand" tabIndex={-1}>
            Save
          </Button>
        </motion.span>
      </motion.div>
      <div className="flex flex-col text-paragraph-sm">
        <motion.div className="flex items-center justify-between border-b border-border py-2.5" variants={slide}>
          <span className="text-muted-foreground">Before</span>
          <span className="relative text-label-sm text-muted-foreground">
            Blue
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 h-px origin-left bg-muted-foreground"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: inView ? 1 : 0 }}
              transition={{ duration: 0.5, ease, delay: 0.9 }}
            />
          </span>
        </motion.div>
        <motion.div className="flex items-center justify-between border-b border-border py-2.5" variants={slide}>
          <span className="text-muted-foreground">Now</span>
          <span className="flex items-center gap-2 text-label-sm">
            <span
              className="size-4 rounded-full border-2 border-site-card transition-colors duration-slow"
              style={{ background: "var(--brand-sheen-start)", outline: "1px solid var(--border)" }}
            />
            {changed ? "Purple" : "Blue"}
          </span>
        </motion.div>
        <motion.div className="flex items-end justify-between pt-3.5" variants={rise}>
          <span className="flex flex-col gap-0.5">
            <span className="text-paragraph-xs text-muted-foreground">Values that follow</span>
            <span className="text-heading-lg">
              <CountUp to={10} play={inView} delay={1.1} />
            </span>
          </span>
          <Badge data-intent="success">You changed one</Badge>
        </motion.div>
      </div>
    </motion.div>
  )
}

/* Ask in your own words: the request types itself, the button presses, and the page rises. */

const ask = "Build a billing page with Wright"

export function AskScene() {
  const { ref, inView } = useScene(0.6)
  const { typed, done } = useTyped(ask, inView, { delay: 0.4 })
  return (
    <div ref={ref} className="flex w-115 flex-col items-center gap-3.5">
      <div className="site-float flex w-full items-center gap-6 rounded-[1.75rem] p-2">
        <p className="min-w-0 flex-1 pl-5 text-left text-label-lg">
          {typed}
          {!done && <span className="site-caret ml-px inline-block h-5 w-0.5 translate-y-0.5 bg-foreground" />}
        </p>
        <motion.span animate={{ scale: done ? [1, 0.9, 1] : 1 }} transition={{ duration: 0.35, ease }}>
          <Button variant="brand" size="icon-lg" tabIndex={-1} aria-label="Send" className="rounded-[1.25rem]">
            <ArrowUpIcon />
          </Button>
        </motion.span>
      </div>
      <motion.div
        className="site-paper flex w-100 items-center gap-3 rounded-[1.25rem] p-4"
        initial={{ opacity: 0, y: 20 }}
        animate={done ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease, delay: 0.3 }}
      >
        <span data-tone="green" className="site-chip flex size-10 shrink-0 items-center justify-center rounded-xl [&_svg]:size-5">
          <LayoutListIcon />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-label-md">Billing page</span>
          <span className="text-paragraph-xs text-muted-foreground">Card, Table, Badge and Button</span>
        </span>
        <Badge data-intent="success">All Wright</Badge>
      </motion.div>
    </div>
  )
}

/* Every state: a save button goes from ready to saved while the steps fill in. */

const stages = [
  { name: "Ready", note: "Default" },
  { name: "Saving", note: "Loading" },
  { name: "Saved", note: "Success" },
]

export function StatesScene() {
  const { ref, inView } = useScene()
  const [stage, setStage] = useState(0)
  useEffect(() => {
    if (!inView) return
    const ids = [setTimeout(() => setStage(1), 1900), setTimeout(() => setStage(2), 3300)]
    return () => ids.forEach(clearTimeout)
  }, [inView])

  return (
    <div ref={ref} className="flex w-124 flex-col items-end gap-3.5">
      <motion.div
        initial={{ opacity: 0, x: 40, scale: 0.9 }}
        animate={inView ? { opacity: 1, x: 0, scale: 1 } : undefined}
        transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.15 }}
      >
        <Button size="md" tabIndex={-1} disabled={stage === 1} className="w-44">
          {stage === 1 && <Spinner />}
          {stage === 2 && <CheckIcon />}
          {["Save changes", "Saving", "Saved"][stage]}
        </Button>
      </motion.div>
      <motion.div
        className="site-paper flex w-full flex-col gap-4 rounded-[1.25rem] p-5"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease, delay: 0.6 }}
      >
        <div className="flex items-center gap-3">
          <span data-tone="pink" className="site-chip flex size-10 shrink-0 items-center justify-center rounded-xl [&_svg]:size-5">
            <SquareMousePointerIcon />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-label-md">Button</span>
            <span className="text-paragraph-xs text-muted-foreground">The same states in Figma and in code</span>
          </span>
          <Badge data-intent={(["neutral", "warning", "success"] as const)[stage]}>{stages[stage].note}</Badge>
        </div>
        <div className="flex gap-1">
          {stages.map((item, i) => (
            <div key={item.name} className="flex min-w-0 flex-1 flex-col gap-2">
              <span className="h-1.5 overflow-hidden rounded-full bg-border">
                <motion.span
                  className="block h-full origin-left rounded-full bg-background-positive"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: inView ? 1 : 0 }}
                  transition={{ duration: 0.7, ease, delay: 1.2 + i * 0.7 }}
                />
              </span>
              <span className={cn("text-label-sm transition-colors duration-slow", i > stage && "text-muted-foreground")}>{item.name}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
