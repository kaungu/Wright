"use client"

import {
  ArrowUpIcon,
  BotIcon,
  CheckIcon,
  CodeIcon,
  FileIcon,
  LayoutListIcon,
  PaletteIcon,
  SearchIcon,
  SettingsIcon,
  SwatchBookIcon,
  UserIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import { FigmaLogo } from "~/components/site/nav-icons"
import { Emblem } from "~/components/site/logo"
import { useInView, useSteps } from "~/lib/use-in-view"

// The drawings on the landing page's cards. Each one tells a small story in a loop, and only while it's on screen.

const sheet = "site-sheet rounded-[1.25rem]"

/* One name, everywhere: the emblem at the top, wired to the four places a component lives. */

const places = [
  { label: "Figma", tone: "pink", icon: FigmaLogo },
  { label: "React", tone: "blue", icon: CodeIcon },
  { label: "Tokens", tone: "yellow", icon: SwatchBookIcon },
  { label: "AI rules", tone: "green", icon: BotIcon },
] as const
const namesWaits = [1400, 1400, 1400, 1400]
const wires = ["M180 0V34Q180 46 168 46H12Q0 46 0 58V94", "M180 0V34Q180 46 168 46H132Q120 46 120 58V94", "M180 0V34Q180 46 192 46H228Q240 46 240 58V94", "M180 0V34Q180 46 192 46H348Q360 46 360 58V94"]

export function NamesScene() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const step = useSteps(namesWaits, inView)
  return (
    <div ref={ref} className="relative h-62.5 w-115 shrink-0 max-sm:scale-70">
      <svg viewBox="-2 -2 364 98" className="absolute top-13.5 left-12 h-24.5 w-91 fill-none" strokeWidth={2} strokeLinecap="round">
        {wires.map((d) => (
          <path key={d} d={d} className="site-wire" />
        ))}
        <path key={step} d={wires[step]} pathLength={1} className="site-wire-pulse" />
      </svg>
      <div className="site-sheet absolute top-0 left-1/2 flex h-14 -translate-x-1/2 items-center gap-2 rounded-full pr-5 pl-4 text-heading-xs">
        <Emblem className="h-3.5 w-auto text-content-brand" />
        Button
      </div>
      <div className="absolute inset-x-0 bottom-0 flex gap-5">
        {places.map(({ label, tone, icon: Icon }, i) => (
          <div
            key={label}
            className={cn(
              "site-sheet flex h-23.5 w-25 flex-col items-center gap-2 rounded-2xl pt-4 text-paragraph-sm transition-transform duration-slow ease-glide",
              i === step && "-translate-y-1"
            )}
          >
            <span data-tone={tone} className="site-tile flex size-9 items-center justify-center rounded-xl [&_svg]:size-5">
              <Icon />
            </span>
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}

/* Change it once: the colour steps round Figma's brand modes, and the rows and the button follow. */

const brands = [
  { value: "blue", label: "Blue" },
  { value: "green", label: "Green" },
  { value: "purple", label: "Purple" },
  { value: "orange", label: "Orange" },
]
const tokenWaits = [2200, 2200, 2200, 2200]

export function TokenScene() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const brand = brands[useSteps(tokenWaits, inView)]
  return (
    <div ref={ref} data-brand={brand.value} className={cn(sheet, "flex w-full max-w-105 flex-col gap-4 p-5")}>
      <div className="flex items-center gap-3">
        <span data-tone="yellow" className="site-tile flex size-12 shrink-0 items-center justify-center rounded-xl [&_svg]:size-5">
          <PaletteIcon />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-heading-xs">Brand colour</span>
          <span className="text-paragraph-xs text-muted-foreground">Figma variable, six modes</span>
        </span>
        <Badge className="max-sm:hidden">In sync</Badge>
      </div>
      <div className="flex flex-col text-paragraph-sm">
        <div className="flex items-center justify-between border-b border-border py-2.5">
          <span className="text-muted-foreground">In Figma</span>
          <span className="flex items-center gap-2">
            <span className="size-4 rounded-full bg-background-brand shadow-bevel-brand transition-colors duration-slow" />
            <span key={brand.value} className="site-rise">{brand.label}</span>
          </span>
        </div>
        <div className="flex items-center justify-between border-b border-border py-2.5">
          <span className="text-muted-foreground">In code</span>
          <span key={brand.value} className="site-rise font-mono text-label-sm">data-brand=&quot;{brand.value}&quot;</span>
        </div>
      </div>
      <Button variant="brand" size="md" className="w-full" tabIndex={-1}>
        Get started
      </Button>
    </div>
  )
}

/* Ask in your own words: the prompt types itself, sends, and the match slides in. */

const ask = "Build a billing page with Wright"
const askWaits = [2000, 700, 3200]

export function AskScene() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const step = useSteps(askWaits, inView, 2)
  return (
    <div ref={ref} className="flex w-full max-w-115 flex-col items-center gap-3.5">
      <div className="site-sheet flex w-full items-center gap-4 rounded-[1.75rem] border border-border p-2 pl-6 sm:pl-7">
        <span className="min-w-0 flex-1 text-label-md sm:text-label-lg">
          <span className={cn("site-type", step === 0 && "site-typing")} style={{ "--chars": ask.length } as React.CSSProperties}>
            {ask}
          </span>
        </span>
        <Button variant="brand" size="icon-lg" tabIndex={-1} aria-label="Send" className={cn("rounded-[1.25rem] transition-transform", step === 1 && "scale-92")}>
          <ArrowUpIcon />
        </Button>
      </div>
      <div
        className={cn(
          sheet,
          "flex w-[87%] items-center gap-3 p-4 transition duration-slower ease-glide",
          step === 2 ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
        )}
      >
        <span data-tone="green" className="site-tile flex size-10 shrink-0 items-center justify-center rounded-xl [&_svg]:size-5">
          <LayoutListIcon />
        </span>
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="text-label-md">Billing page</span>
          <span className="truncate text-paragraph-xs text-muted-foreground">Card, Table, Badge and Button, all from Wright</span>
        </span>
      </div>
    </div>
  )
}

/* Every state: one save, from resting to done. */

const states = [
  { label: "Ready", note: "Default" },
  { label: "Saving", note: "Loading" },
  { label: "Saved", note: "Success" },
]
const statesWaits = [1600, 1800, 2200]

export function StatesScene() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const step = useSteps(statesWaits, inView, 2)
  return (
    <div ref={ref} className="flex w-full max-w-124 flex-col items-end gap-3.5">
      <Button size="md" tabIndex={-1} disabled={step === 1} className="w-40">
        {step === 1 && <Spinner />}
        {step === 2 && <CheckIcon />}
        {["Save changes", "Saving", "Saved"][step]}
      </Button>
      <div className={cn(sheet, "flex w-full flex-col gap-4 p-5")}>
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted [&_svg]:size-5">
            <FileIcon />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-label-md">Button</span>
            <span className="text-paragraph-xs text-muted-foreground">Every state in Figma and in code</span>
          </span>
          <Badge key={step} data-intent={step === 2 ? "success" : step === 1 ? "warning" : "neutral"} className="site-rise">
            {states[step].note}
          </Badge>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {states.map((state, i) => (
            <span key={state.label} className="flex flex-col gap-2">
              <span className="h-1.5 overflow-hidden rounded-full bg-muted">
                <span
                  className="block h-full origin-left rounded-full bg-background-positive transition-transform duration-slower ease-glide"
                  style={{ transform: `scaleX(${i <= step ? 1 : 0})` }}
                />
              </span>
              <span className={cn("text-label-sm transition-colors", i > step && "text-muted-foreground")}>{state.label}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* Day and night: one card, with the dark version wiped across it. */

function Plan({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={cn("bg-card text-card-foreground flex flex-col gap-4 rounded-[1.25rem] p-5", className)} style={style}>
      <div className="flex items-center justify-between text-label-md">
        This week
        <Badge data-intent="success">+12%</Badge>
      </div>
      <div className="flex h-20 items-end gap-2">
        {[42, 64, 50, 78, 60, 92, 74].map((height, i) => (
          <span key={i} className={cn("flex-1 rounded-sm", i === 5 ? "bg-background-brand" : "bg-muted")} style={{ height: `${height}%` }} />
        ))}
      </div>
      <Button variant="outline" tabIndex={-1} className="w-full">
        See the report
      </Button>
    </div>
  )
}

export function ThemeScene() {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} data-running={inView || undefined} className="site-wipe site-sheet relative w-full max-w-70 rounded-[1.25rem]">
      <div className="light">
        <Plan />
      </div>
      <div className="dark site-wipe-top absolute inset-0">
        <Plan className="h-full" />
      </div>
      <span className="site-wipe-edge absolute -inset-y-3 w-0.5 rounded-full bg-background-brand" />
    </div>
  )
}

/* Hands on the keyboard: the highlight walks down a menu as the arrow key is pressed. */

const menu = [
  { label: "Search", icon: SearchIcon, keys: "⌘K" },
  { label: "Profile", icon: UserIcon, keys: "⌘P" },
  { label: "Settings", icon: SettingsIcon, keys: "⌘," },
]
const keyWaits = [1100, 1100, 1700]

export function KeyboardScene() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const step = useSteps(keyWaits, inView, 1)
  return (
    <div ref={ref} className="flex w-full max-w-70 flex-col items-center gap-4">
      <div className={cn(sheet, "relative w-full p-2")}>
        <span
          className="absolute inset-x-2 top-2 h-10 rounded-xl bg-accent transition-transform duration-slow ease-glide"
          style={{ transform: `translateY(${step * 100}%)` }}
        />
        {menu.map(({ label, icon: Icon, keys }) => (
          <span key={label} className="relative flex h-10 items-center gap-3 px-3 text-label-sm">
            <Icon className="size-4 text-muted-foreground" />
            {label}
            <Kbd className="ml-auto">{keys}</Kbd>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        {["↑", "↓", "Enter"].map((key, i) => (
          <span
            key={key}
            className={cn(
              "site-key flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-label-sm",
              inView && i === (step === 2 ? 2 : 1) && "site-key-press"
            )}
          >
            <span key={step}>{key}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* Checked on every change: the list ticks itself off. */

const checks = ["Tokens match Figma", "Types and lint", "Looks right in light", "Looks right in dark"]
const checkWaits = [700, 700, 700, 700, 2600]

export function ChecksScene() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const done = useSteps(checkWaits, inView, 4)
  return (
    <div ref={ref} className={cn(sheet, "w-full max-w-70 px-5 py-2")}>
      {checks.map((check, i) => (
        <span key={check} className="flex h-11 items-center gap-3 border-b border-border text-paragraph-sm last:border-0">
          <span className="relative size-5 shrink-0">
            <span className="absolute inset-0 rounded-full border-2 border-border" />
            <span
              className={cn(
                "absolute inset-0 flex items-center justify-center rounded-full bg-background-positive text-content-on-color transition duration-slow ease-glide [&_svg]:size-3",
                i < done ? "scale-100 opacity-100" : "scale-50 opacity-0"
              )}
            >
              <CheckIcon strokeWidth={3} />
            </span>
          </span>
          <span className={cn("transition-colors", i >= done && "text-muted-foreground")}>{check}</span>
        </span>
      ))}
    </div>
  )
}
