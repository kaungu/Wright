import { readdirSync } from "node:fs"
import { join } from "node:path"
import Link from "next/link"
import { BoldIcon, CheckIcon, ChevronRightIcon, ItalicIcon, MailIcon, PlusIcon, SearchIcon, UnderlineIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar"
import { Badge, BadgeDot } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Reveal } from "~/lib/motion"

const tiles: { title: string; slug: string; drawing: React.ReactNode }[] = [
  {
    title: "Button",
    slug: "button",
    drawing: (
      <div className="flex flex-col items-center gap-3">
        <Button variant="brand" size="md">Get started</Button>
        <Button variant="outline">Not now</Button>
      </div>
    ),
  },
  {
    title: "Badge",
    slug: "badge",
    drawing: (
      <div className="flex max-w-48 flex-wrap justify-center gap-2">
        <Badge size="md" data-intent="success"><CheckIcon />Paid</Badge>
        <Badge size="md" data-intent="warning"><BadgeDot />Pending</Badge>
        <Badge size="md" data-intent="danger">Overdue</Badge>
        <Badge size="md" data-intent="brand" variant="solid">New</Badge>
      </div>
    ),
  },
  {
    title: "Avatar",
    slug: "avatar",
    drawing: (
      <AvatarGroup className="max-sm:[&>*:nth-child(3)]:hidden">
        {[1, 2, 3].map((n) => (
          <Avatar key={n} size="lg">
            <AvatarImage src={`/demo/mesh-${n}.svg`} alt="" />
            <AvatarFallback>W</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount>+5</AvatarGroupCount>
      </AvatarGroup>
    ),
  },
  {
    title: "Input group",
    slug: "input-group",
    drawing: (
      <InputGroup className="w-36 bg-background sm:w-52">
        <InputGroupAddon><SearchIcon /></InputGroupAddon>
        <InputGroupInput placeholder="Search…" aria-label="Search" />
        <InputGroupAddon align="inline-end"><Kbd>/</Kbd></InputGroupAddon>
      </InputGroup>
    ),
  },
  {
    title: "Tabs",
    slug: "tabs",
    drawing: (
      <Tabs defaultValue="week">
        <TabsList aria-label="Period">
          <TabsTrigger value="day">Day</TabsTrigger>
          <TabsTrigger value="week">Week</TabsTrigger>
          <TabsTrigger value="month">Month</TabsTrigger>
        </TabsList>
      </Tabs>
    ),
  },
  {
    title: "Switch",
    slug: "switch",
    drawing: (
      <Card size="sm" className="w-36 px-4 sm:w-52">
        {["Email", "Text message"].map((label, i) => (
          <span key={label} className="flex items-center justify-between">
            <Label>{label}</Label>
            <Switch theme="brand" defaultChecked={i === 0} aria-label={label} />
          </span>
        ))}
      </Card>
    ),
  },
  {
    title: "Progress",
    slug: "progress",
    drawing: (
      <Card size="sm" className="w-36 px-4 sm:w-52">
        <Progress value={64}>
          <ProgressLabel>Uploading</ProgressLabel>
          <ProgressValue />
        </Progress>
      </Card>
    ),
  },
  {
    title: "Featured icon",
    slug: "featured-icon",
    drawing: (
      <div className="flex gap-3">
        <FeaturedIcon variant="solid" data-intent="brand" size="md"><MailIcon /></FeaturedIcon>
        <FeaturedIcon variant="subtle" data-intent="brand" size="md"><MailIcon /></FeaturedIcon>
        <FeaturedIcon variant="outline" size="md"><PlusIcon /></FeaturedIcon>
      </div>
    ),
  },
  {
    title: "Toggle group",
    slug: "toggle-group",
    drawing: (
      <ToggleGroup variant="outline" spacing={0} multiple defaultValue={["bold"]} aria-label="Text style" className="rounded-md bg-background">
        <ToggleGroupItem value="bold" aria-label="Bold"><BoldIcon /></ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic"><ItalicIcon /></ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Underline"><UnderlineIcon /></ToggleGroupItem>
      </ToggleGroup>
    ),
  },
  {
    title: "Radio group",
    slug: "radio-group",
    drawing: (
      <RadioGroup className="w-auto" defaultValue="card" aria-label="Pay with">
        {["Card", "M-Pesa", "Bank transfer"].map((label) => (
          <span key={label} className="flex items-center gap-3">
            <RadioGroupItem value={label.toLowerCase()} aria-label={label} />
            <Label>{label}</Label>
          </span>
        ))}
      </RadioGroup>
    ),
  },
  { title: "Slider", slug: "slider", drawing: <div className="w-36 sm:w-48"><Slider defaultValue={[60]} aria-label="Volume" /></div> },
  {
    title: "Kbd",
    slug: "kbd",
    drawing: (
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    ),
  },
]

function examples(slug: string) {
  const count = readdirSync(join(process.cwd(), "src/demos", slug)).length
  return `${count} ${count === 1 ? "example" : "examples"}`
}

/** Twelve components on grey tiles. The last row fades away under the button to all of them. */
export function Gallery({ components }: { components: number }) {
  return (
    <div className="relative mt-12 pb-10">
      <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-4">
        {tiles.map(({ title, slug, drawing }, i) => (
          <li key={slug} className={i > 7 ? "max-lg:hidden" : undefined}>
            <Reveal amount={0.15} delay={(i % 4) * 0.09}>
              <Link href={`/components/${slug}/`} className="group flex flex-col gap-4 rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-border-focus-ring">
                <span inert className="site-tile flex h-44 items-center justify-center overflow-hidden rounded-2xl shadow-[inset_0_0_0_1px_rgb(0_0_0/0.02)] sm:h-56">
                  <span className="transition-transform duration-slower ease-glide group-hover:-translate-y-1">{drawing}</span>
                </span>
                <span className="flex flex-col gap-1 px-1">
                  <span className="text-label-md">{title}</span>
                  <span className="text-paragraph-sm text-muted-foreground">{examples(slug)}</span>
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-96 items-end justify-center bg-linear-to-t from-canvas from-30% to-transparent pb-6">
        <Button size="md" className="pointer-events-auto" render={<Link href="/components/button/" />} nativeButton={false}>
          Browse all {components} components
          <ChevronRightIcon />
        </Button>
      </div>
    </div>
  )
}
