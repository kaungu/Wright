"use client"

import { useState } from "react"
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

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Item, ItemActions, ItemContent, ItemTitle } from "@/components/ui/item"
import { FigmaLogo } from "~/components/site/nav-icons"
import { Showcase } from "~/components/landing/showcase"
import { Window } from "~/components/landing/window"
import { RailHandle } from "~/components/site/rail"
import { links } from "~/lib/links"
import { Reveal } from "~/lib/motion"
import { cn } from "@/lib/utils"

export type TokenRow = { name: string; css: string; tailwind: string; light: string; dark: string }

/** The four things Wright is made of, in a row between two lines. Picking one changes the window underneath, which opens on the components. */
export function Products({
  components,
  tokenCount,
  tokens,
  rules,
}: {
  components: number
  tokenCount: number
  tokens: TokenRow[]
  rules: string[]
}) {
  const [value, setValue] = useState("components")

  const products = [
    {
      value: "components",
      title: "Components",
      tag: "React",
      text: `${components} parts, ready to use`,
      icon: BoxIcon,
      address: "Made with Wright",
      headline: `${components} components, all free`,
      line: "Everything above is made from them. Go on, click something.",
      action: "See the components",
      link: <Link href="/components/button/" />,
    },
    {
      value: "figma",
      title: "Figma kit",
      tag: "Design",
      text: "The same parts to design with",
      icon: FigmaLogo,
      address: "Wright UI Kit",
      headline: "The same parts, in Figma",
      line: "Every variant and state, ready to drop into a design.",
      action: "Open in Figma",
      link: <a href={links.figma} target="_blank" rel="noreferrer" />,
    },
    {
      value: "tokens",
      title: "Tokens",
      tag: "CSS",
      text: `${tokenCount} values from one place`,
      icon: SwatchBookIcon,
      address: "tokens.css",
      headline: "Change a value once",
      line: "Every component picks it up, in light and dark.",
      action: "See the tokens",
      link: <Link href="/foundations/colour/" />,
    },
    {
      value: "ai",
      title: "AI rules",
      tag: "Agents",
      text: "So your AI tool gets it right",
      icon: BotIcon,
      address: "AGENTS.md",
      headline: "Rules your AI tool can follow",
      line: "It uses the parts you have and never makes up a style.",
      action: "Set up your AI tool",
      link: <a href="#ai" />,
    },
  ]
  const page = products.find((product) => product.value === value) ?? products[0]

  return (
    <Tabs.Root value={value} onValueChange={(next) => setValue(String(next))}>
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
              <FeaturedIcon variant={id === value ? "solid" : "outline"} data-intent={id === value ? "brand" : undefined}>
                <Icon />
              </FeaturedIcon>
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
        <Reveal amount={0.1}>
          <Window address={page.address} bare={value === "components"}>
            <Tabs.Panel value="components" className="max-h-272 overflow-hidden outline-none md:max-h-168">
              <Showcase />
            </Tabs.Panel>
            {/* One height for the other three, so the page stays still between them. */}
            <Tabs.Panel value="figma" className="outline-none lg:h-136">
              <FigmaFile />
            </Tabs.Panel>
            <Tabs.Panel value="tokens" className="outline-none lg:h-136">
              <TokenTable rows={tokens} />
            </Tabs.Panel>
            <Tabs.Panel value="ai" className="outline-none lg:h-136">
              <Rules rules={rules} />
            </Tabs.Panel>
          </Window>
        </Reveal>
        {/* The window fades into the page, under the bar with the way on. */}
        <div className="pointer-events-none absolute inset-x-0 -bottom-px h-72 bg-linear-to-t from-canvas from-20% to-transparent" />
        <div className="site-band dark absolute inset-x-3 bottom-0 mx-auto flex max-w-240 items-center gap-5 rounded-[1.75rem] p-5 text-foreground max-sm:flex-col max-sm:items-stretch sm:inset-x-8 sm:px-7">
          <FeaturedIcon variant="outline" size="md" className="max-sm:hidden">
            <page.icon />
          </FeaturedIcon>
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="text-heading-xs">{page.headline}</span>
            <span className="text-paragraph-md text-muted-foreground">{page.line}</span>
          </span>
          <Button variant="brand" size="md" nativeButton={false} render={page.link}>
            {page.action}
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
        <div className="relative grid grid-cols-[auto_auto] items-center gap-x-6 gap-y-5 rounded-lg border border-dashed border-site-figma bg-site-card p-7 max-sm:gap-x-3 max-sm:p-4">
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
        <Card size="sm" className="max-w-88">
          <CardContent className="flex flex-col gap-4">
            <p className="flex items-start gap-2 text-paragraph-sm">
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-content-positive" />
              Done. The button asks first, using Wright's Alert dialog.
            </p>
            <Item variant="outline" size="sm">
              <ItemContent>
                <ItemTitle>Delete project</ItemTitle>
              </ItemContent>
              <ItemActions>
                <Button variant="destructive">
                  <TrashIcon />
                  Delete
                </Button>
              </ItemActions>
            </Item>
            <span className="flex flex-wrap gap-1.5">
              <Badge>Button</Badge>
              <Badge>Alert dialog</Badge>
              <Badge data-intent="success">No made-up styles</Badge>
            </span>
          </CardContent>
        </Card>
        <InputGroup className="max-w-88 bg-background">
          <InputGroupInput placeholder="Ask for a change" aria-label="Ask for a change" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" variant="default" aria-label="Send">
              <ArrowUpIcon />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>
  )
}
