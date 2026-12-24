"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Tabs } from "@base-ui/react/tabs"
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  BotIcon,
  BoxIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ComponentIcon,
  DiamondIcon,
  FrameIcon,
  SwatchBookIcon,
  TrashIcon,
} from "lucide-react"
import { useInView } from "motion/react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FigmaLogo } from "~/components/site/nav-icons"
import { Code, Window } from "~/components/landing/window"
import { RailHandle } from "~/components/site/rail"
import Invoice from "~/demos/landing/invoice"
import { links } from "~/lib/links"
import { Reveal, useReducedMotion } from "~/lib/motion"
import { cn } from "@/lib/utils"

export type TokenRow = { name: string; css: string; tailwind: string; light: string; dark: string }

const wait = 7000

/** The four things Wright is made of, in a row between two lines. Picking one changes the window underneath. */
export function Products({
  components,
  tokenCount,
  code,
  tokens,
  rules,
}: {
  components: number
  tokenCount: number
  code: string
  tokens: TokenRow[]
  rules: string[]
}) {
  const [value, setValue] = useState("components")
  const [held, setHeld] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const inView = useInView(root, { amount: 0.4 })
  const reduced = useReducedMotion()

  const products = [
    { value: "components", title: "Components", tag: "React", text: `${components} parts, ready to use`, icon: BoxIcon },
    { value: "figma", title: "Figma kit", tag: "Design", text: "The same parts to design with", icon: FigmaLogo },
    { value: "tokens", title: "Tokens", tag: "CSS", text: `${tokenCount} values from one place`, icon: SwatchBookIcon },
    { value: "ai", title: "AI rules", tag: "Agents", text: "So your AI tool gets it right", icon: BotIcon },
  ]

  // Moves on by itself until someone picks one, and waits while the pointer or the keyboard is in it.
  useEffect(() => {
    if (!inView || held || reduced) return
    const order = ["components", "figma", "tokens", "ai"]
    const id = setTimeout(() => setValue(order[(order.indexOf(value) + 1) % order.length]), wait)
    return () => clearTimeout(id)
  }, [value, inView, held, reduced])

  return (
    <Tabs.Root ref={root} value={value} onValueChange={(next) => setValue(String(next))} onPointerEnter={() => setHeld(true)} onFocus={() => setHeld(true)}>
      <div className="relative">
        <span aria-hidden="true" className="absolute top-0 left-1/2 h-px w-screen -translate-x-1/2 bg-site-line" />
        <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-px w-screen -translate-x-1/2 bg-site-line" />
        {["-top-1 -left-1.25", "-top-1 -right-1.25", "-bottom-1 -left-1.25", "-right-1.25 -bottom-1"].map((corner) => (
          <RailHandle key={corner} className={cn("max-xl:hidden", corner)} />
        ))}
        <Tabs.List aria-label="What's in Wright" className="relative grid grid-cols-2 lg:grid-cols-4">
          {products.map(({ value: id, title, tag, text, icon: Icon }, i) => (
            <Tabs.Tab
              key={id}
              value={id}
              className={cn(
                "group relative flex flex-col items-start gap-4 border-site-line px-4 py-6 text-left outline-none focus-visible:ring-3 focus-visible:ring-border-focus-ring focus-visible:ring-inset sm:px-7 sm:py-8",
                i % 2 === 1 && "border-l",
                i > 0 && "lg:border-l",
                i > 1 && "max-lg:border-t"
              )}
            >
              <span className="site-raised-sm flex h-9 w-12 items-center justify-center rounded-[0.625rem] text-content-tertiary transition-colors duration-slow group-data-active:bg-background-brand group-data-active:text-content-on-color group-data-active:shadow-bevel-brand [&_svg]:size-4.5">
                <Icon />
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="flex items-center gap-2 text-label-md">
                  {title}
                  <Badge className="max-sm:hidden">{tag}</Badge>
                </span>
                <span className="text-paragraph-sm text-muted-foreground">{text}</span>
              </span>
            </Tabs.Tab>
          ))}
          <Tabs.Indicator className="absolute bottom-0 left-0 z-1 h-0.5 w-11 translate-x-[calc(var(--active-tab-left)+1.75rem)] rounded-full bg-background-brand transition-transform duration-500 ease-[cubic-bezier(.33,1,.68,1)] max-lg:hidden" />
        </Tabs.List>
      </div>

      <div className="relative px-3 pt-8 sm:px-8 lg:pt-12">
        <Reveal amount={0.15}>
          <Window
            address={{ components: "invoice.tsx", figma: "Wright UI Kit", tokens: "tokens.css", ai: "AGENTS.md" }[value] ?? ""}
          >
            {/* One height for all four, so the page doesn't jump when the window changes. */}
            <div className="lg:h-124">
              <Tabs.Panel value="components" className="grid h-full outline-none lg:grid-cols-2">
                <Code html={code} label="Code for the invoice card" className="h-full max-lg:order-2 max-lg:max-h-80 border-border max-lg:border-t lg:border-r" />
                <div className="site-dots flex items-center justify-center p-6 max-lg:py-12 lg:pb-24">
                  <Invoice />
                </div>
              </Tabs.Panel>
              <Tabs.Panel value="figma" className="h-full outline-none">
                <FigmaFile />
              </Tabs.Panel>
              <Tabs.Panel value="tokens" className="h-full outline-none">
                <TokenTable rows={tokens} />
              </Tabs.Panel>
              <Tabs.Panel value="ai" className="h-full outline-none">
                <Rules rules={rules} />
              </Tabs.Panel>
            </div>
          </Window>
        </Reveal>
        {/* The window fades into the page, with the way on. */}
        <div className="pointer-events-none absolute inset-x-0 -bottom-px flex h-36 items-end justify-center bg-linear-to-t from-canvas from-25% to-transparent">
          <Button
            variant="ghost"
            className="site-raised-sm pointer-events-auto mb-2"
            nativeButton={false}
            render={
              {
                components: <Link href="/components/button/" />,
                figma: <a href={links.figma} target="_blank" rel="noreferrer" />,
                tokens: <Link href="/foundations/colour/" />,
                ai: <a href="#ai" />,
              }[value]
            }
          >
            {{ components: "See the components", figma: "Open in Figma", tokens: "See the tokens", ai: "Set up your AI tool" }[value]}
            {value === "figma" ? <ArrowUpRightIcon /> : <ChevronRightIcon />}
          </Button>
        </div>
      </div>
    </Tabs.Root>
  )
}

/* A picture of the kit's Buttons page in Figma's editor. */

const layers = [
  { name: "Buttons", icon: FrameIcon, depth: 0 },
  { name: "Button", icon: ComponentIcon, depth: 1, set: true },
  { name: "Variant=Default", icon: DiamondIcon, depth: 2, set: true },
  { name: "Variant=Brand", icon: DiamondIcon, depth: 2, set: true, active: true },
  { name: "Variant=Secondary", icon: DiamondIcon, depth: 2, set: true },
  { name: "Variant=Outline", icon: DiamondIcon, depth: 2, set: true },
  { name: "Variant=Destructive", icon: DiamondIcon, depth: 2, set: true },
]
const variants = ["default", "brand", "secondary", "outline", "destructive"] as const
const sizes = [
  { label: "Small", value: "sm" },
  { label: "Medium", value: "md" },
] as const
const properties = [
  { name: "Variant", value: "Brand" },
  { name: "Size", value: "Medium" },
  { name: "Shape", value: "Rectangle" },
  { name: "State", value: "Default" },
]

function FigmaFile() {
  return (
    <div inert className="grid h-full lg:grid-cols-[14rem_minmax(0,1fr)_15rem]">
      <div className="flex flex-col gap-0.5 border-r border-border p-3 max-lg:hidden">
        <span className="px-2 pt-1 pb-3 text-label-sm">Layers</span>
        {layers.map(({ name, icon: Icon, depth, set, active }) => (
          <span
            key={name}
            style={{ paddingLeft: `${0.5 + depth}rem` }}
            className={cn("flex h-8 items-center gap-2 rounded-md text-paragraph-xs", set && "text-site-figma", active && "bg-site-figma/10")}
          >
            <Icon className="size-3 shrink-0" />
            {name}
          </span>
        ))}
      </div>
      <div className="site-dots flex items-center justify-center overflow-hidden p-6 max-lg:py-14 lg:pb-24">
        <div className="relative grid grid-cols-[auto_auto] items-center gap-x-6 gap-y-5 rounded-lg border border-dashed border-site-figma bg-site-card p-7 max-sm:scale-85">
          <span className="absolute -top-6 left-0 flex items-center gap-1 text-label-xs text-site-figma">
            <ComponentIcon className="size-3" />
            Button
          </span>
          {variants.flatMap((variant) =>
            sizes.map((size) => (
              <span key={variant + size.value} className="relative justify-self-start">
                <Button variant={variant} size={size.value}>
                  Continue
                </Button>
                {variant === "brand" && size.value === "md" && (
                  <span className="absolute -inset-1.5 border border-site-figma">
                    {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-right-1 -bottom-1"].map((corner) => (
                      <span key={corner} className={`absolute size-2 border border-site-figma bg-site-card ${corner}`} />
                    ))}
                  </span>
                )}
              </span>
            ))
          )}
        </div>
      </div>
      <div className="flex flex-col gap-5 border-l border-border p-5 max-lg:hidden">
        <span className="flex items-center gap-2 text-label-sm">
          <ComponentIcon className="size-4 text-site-figma" />
          Button
        </span>
        {properties.map((property) => (
          <span key={property.name} className="flex items-center justify-between text-paragraph-xs">
            <span className="text-muted-foreground">{property.name}</span>
            <span className="flex h-8 w-30 items-center justify-between rounded-md bg-muted px-2.5 text-label-xs">
              {property.value}
              <ChevronDownIcon className="size-3 text-muted-foreground" />
            </span>
          </span>
        ))}
        <span className="mt-1 flex flex-col gap-2 border-t border-border pt-5">
          <span className="text-label-xs text-muted-foreground">In code</span>
          <span className="font-mono text-paragraph-xs">
            &lt;Button <span className="text-content-brand">variant</span>=&quot;brand&quot; <span className="text-content-brand">size</span>=&quot;md&quot;&gt;
          </span>
        </span>
      </div>
    </div>
  )
}

/* Real rows from the token export. */

function TokenTable({ rows }: { rows: TokenRow[] }) {
  return (
    <table className="w-full text-left">
      <thead>
        <tr className="border-b border-border text-label-xs text-muted-foreground [&_th]:h-12 [&_th]:px-6 [&_th]:font-medium">
          <th>In Figma</th>
          <th className="max-md:hidden">In CSS</th>
          <th className="max-sm:hidden">In Tailwind</th>
          <th>Light</th>
          <th>Dark</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name} className="h-14 border-b border-border text-paragraph-sm last:border-0 [&_td]:px-6">
            <td className="text-label-sm">{row.name}</td>
            <td className="font-mono text-paragraph-xs text-muted-foreground max-md:hidden">var(--{row.css})</td>
            <td className="font-mono text-paragraph-xs text-muted-foreground max-sm:hidden">{row.tailwind}</td>
            {[
              ["light", row.light],
              ["dark", row.dark],
            ].map(([mode, label]) => (
              <td key={mode}>
                <span className="flex items-center gap-2">
                  <span className={cn(mode, "size-5 rounded-md border border-black/10")} style={{ background: `var(--${row.css})` }} />
                  <span className="text-muted-foreground max-lg:hidden">{label}</span>
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/* The rules file, and what an AI tool does with it. */

function Rules({ rules }: { rules: string[] }) {
  return (
    <div className="grid h-full lg:grid-cols-2">
      <ol className="flex flex-col gap-3.5 overflow-hidden border-border p-6 max-lg:order-2 max-lg:border-t sm:p-8 lg:border-r">
        {rules.map((rule, i) => (
          <li key={rule} className="flex gap-4 text-paragraph-sm">
            <span className="w-4 shrink-0 text-right font-mono text-paragraph-xs text-content-tertiary tabular-nums">{i + 1}</span>
            {rule}
          </li>
        ))}
      </ol>
      <div inert className="site-dots flex flex-col justify-center gap-4 p-6 max-lg:py-12 sm:px-12 lg:pb-24">
        <p className="ml-auto max-w-72 rounded-2xl rounded-br-md bg-primary px-4 py-3 text-paragraph-sm text-primary-foreground">
          Let people delete a project. Make it hard to do by mistake.
        </p>
        <div className="site-paper flex max-w-88 flex-col gap-4 rounded-2xl rounded-bl-md p-5">
          <p className="flex items-start gap-2 text-paragraph-sm">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-content-positive" />
            Done. The button asks first, using Wright's Alert dialog.
          </p>
          <div className="flex items-center justify-between rounded-xl border border-border p-3 pl-4">
            <span className="text-label-sm">Delete project</span>
            <Button variant="destructive">
              <TrashIcon />
              Delete
            </Button>
          </div>
          <span className="flex flex-wrap gap-1.5">
            <Badge>Button</Badge>
            <Badge>Alert dialog</Badge>
            <Badge data-intent="success">No made-up styles</Badge>
          </span>
        </div>
        <div className="site-float flex h-12 max-w-88 items-center justify-between rounded-2xl pr-2 pl-4 text-paragraph-sm text-muted-foreground">
          Ask for a change
          <Button size="icon-xs" aria-label="Send">
            <ArrowUpIcon />
          </Button>
        </div>
      </div>
    </div>
  )
}
