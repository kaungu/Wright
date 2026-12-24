"use client"

import { useState } from "react"
import { CheckIcon, CircleAlertIcon, CircleCheckIcon, ComponentIcon, InfoIcon, TriangleAlertIcon } from "lucide-react"
import { motion } from "motion/react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { ease, pop, rise, stagger, useLoop, useScene } from "~/lib/motion"

// The drawings on the landing page's cards, made from Wright's own components. Each plays when it comes into view.

/* One part, one name: Figma's layers on the left, the code on the right, and the selected part between them. */

const parts = [
  { figma: "Card", code: "Card", depth: 0 },
  { figma: "Card.Header", code: "CardHeader", depth: 1 },
  { figma: "Card.Title", code: "CardTitle", depth: 2 },
  { figma: "Card.Description", code: "CardDescription", depth: 2 },
  { figma: "Card.Content", code: "CardContent", depth: 1 },
  { figma: "Card.Footer", code: "CardFooter", depth: 1 },
  { figma: "Button", code: "Button", depth: 2 },
]
const indent = ["pl-3", "pl-6", "pl-9"]

export function NamesScene() {
  const { ref, inView } = useScene(0.4)
  const [held, setHeld] = useState(false)
  const [step, setStep] = useLoop(parts.length, 1600, inView && !held)
  // The part that is selected gets Figma's purple outline.
  const picked = (part: string) => cn("outline-2 outline-offset-2 outline-transparent transition-[outline-color] duration-base", parts[step].figma === part && "outline-site-figma")

  const list = (side: "figma" | "code") => (
    <Card size="sm" className={cn("w-full min-w-0 gap-0 p-1 pt-0", side === "code" && "font-mono")}>
      <span className="px-3 py-2.5 font-sans text-label-xs text-muted-foreground">{side === "figma" ? "Layers in Figma" : "Code in React"}</span>
      {parts.map((part, i) => (
        <span
          key={part.figma}
          onPointerEnter={() => {
            setHeld(true)
            setStep(i)
          }}
          onPointerLeave={() => setHeld(false)}
          className={cn(
            "flex h-7 items-center gap-2 rounded-md pr-2 text-label-xs text-muted-foreground transition-colors duration-base",
            indent[part.depth],
            i === step && "bg-site-figma/12 text-foreground"
          )}
        >
          {side === "figma" && <ComponentIcon className="size-3 shrink-0 text-site-figma" />}
          <span className="truncate">{side === "figma" ? part.figma : `<${part.code}>`}</span>
        </span>
      ))}
    </Card>
  )

  return (
    <div ref={ref} aria-hidden="true" className="grid w-full max-w-180 grid-cols-2 items-center gap-3 px-4 md:grid-cols-[11rem_minmax(0,1fr)_12.5rem] md:gap-5 md:px-6">
      {list("figma")}
      <div className="relative max-md:hidden">
        <Card className={cn("w-full", picked("Card"))}>
          <CardHeader className={cn("rounded-xs", picked("Card.Header"))}>
            <CardTitle className={cn("w-fit rounded-xs", picked("Card.Title"))}>Team plan</CardTitle>
            <CardDescription className={cn("w-fit rounded-xs", picked("Card.Description"))}>Billed every month</CardDescription>
          </CardHeader>
          <CardContent className={cn("rounded-xs text-paragraph-sm", picked("Card.Content"))}>10 people, renews on 1 January.</CardContent>
          <CardFooter className={cn("rounded-xs", picked("Card.Footer"))}>
            <Button tabIndex={-1} className={cn("w-full", picked("Button"))}>
              Change plan
            </Button>
          </CardFooter>
        </Card>
      </div>
      {list("code")}
    </div>
  )
}

/* Every state: a component set, as it's drawn in Figma, with the selection moving through it. */

const states = ["Default", "Focus", "Error", "Loading", "Disabled"]

export function StatesScene() {
  const { ref, inView, state } = useScene(0.4)
  const [step] = useLoop(states.length, 1400, inView)
  const button = (variant: "default" | "outline", name: string) => (
    <Button
      variant={variant}
      tabIndex={-1}
      disabled={name === "Disabled" || name === "Loading"}
      aria-invalid={name === "Error" || undefined}
      className={cn("w-24 px-0", name === "Focus" && "ring-3 ring-border-focus-ring")}
    >
      {name === "Loading" ? <Spinner /> : "Save"}
    </Button>
  )
  return (
    <motion.div
      ref={ref}
      inert
      variants={stagger(0.09, 0.1)}
      initial="hidden"
      animate={state}
      className="relative flex flex-col gap-1 rounded-lg border border-dashed border-site-figma p-3"
    >
      {states.map((name, i) => (
        <motion.div key={name} variants={rise} className="relative flex items-center gap-3 px-2 py-1.5">
          <span className={cn("w-14 text-label-xs transition-colors duration-base", i === step ? "text-foreground" : "text-muted-foreground")}>{name}</span>
          {button("default", name)}
          {button("outline", name)}
          {i === step && (
            <motion.span layoutId="state" transition={{ duration: 0.5, ease }} className="absolute inset-0 rounded-md border border-ring">
              {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-right-1 -bottom-1"].map((corner) => (
                <span key={corner} className={cn("absolute size-1.75 border border-ring bg-site-card", corner)} />
              ))}
            </motion.span>
          )}
        </motion.div>
      ))}
    </motion.div>
  )
}

/* Everything lands on a 4: the gaps in a card, measured the way Figma shows them. */

function Gap({ size, className, delay }: { size: number; className: string; delay: number }) {
  return (
    <motion.span
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4, delay } } }}
      className={cn("site-measure absolute flex items-center justify-center", className)}
    >
      <span className={cn("rounded-xs bg-site-measure font-mono text-label-xs text-content-on-color tabular-nums", size < 24 ? "px-px" : "px-1")}>
        {size}
      </span>
    </motion.span>
  )
}

export function SpacingScene() {
  const { ref, state } = useScene(0.4)
  return (
    <motion.div ref={ref} inert initial="hidden" animate={state} className="relative w-72">
      <Card className="px-6">
        <span className="flex items-center gap-4">
          <Avatar size="lg">
            <AvatarImage src="/demo/mesh-1.svg" alt="" />
            <AvatarFallback>AW</AvatarFallback>
          </Avatar>
          <span className="flex flex-col gap-1">
            <span className="text-label-md">Amani Wanjiru</span>
            <span className="text-paragraph-sm text-muted-foreground">Finance</span>
          </span>
        </span>
        <span className="flex gap-2">
          <Button tabIndex={-1} className="flex-1 px-0">
            Message
          </Button>
          <Button variant="outline" tabIndex={-1} className="flex-1 px-0">
            Profile
          </Button>
        </span>
      </Card>
      <Gap size={24} delay={0.3} className="inset-x-0 top-0 h-6 rounded-t-xl" />
      <Gap size={24} delay={0.45} className="inset-y-6 left-0 w-6" />
      <Gap size={24} delay={0.45} className="inset-y-6 right-0 w-6" />
      <Gap size={16} delay={0.6} className="top-6 left-20 h-14 w-4" />
      <Gap size={24} delay={0.75} className="inset-x-6 top-20 h-6" />
      <Gap size={8} delay={0.9} className="bottom-6 left-1/2 h-9 w-2 -translate-x-1/2" />
      <Gap size={24} delay={1.05} className="inset-x-0 bottom-0 h-6 rounded-b-xl" />
    </motion.div>
  )
}

/* Say what it means: pick a meaning and the message changes colour. */

const intents = [
  { value: "neutral", label: "Neutral", icon: InfoIcon, title: "Your plan renews soon", text: "On 1 January, by card." },
  { value: "success", label: "Success", icon: CircleCheckIcon, title: "Payment received", text: "We sent you a receipt." },
  { value: "warning", label: "Warning", icon: TriangleAlertIcon, title: "Your card expires soon", text: "Add a new one by Friday." },
  { value: "danger", label: "Danger", icon: CircleAlertIcon, title: "Payment failed", text: "Try again or use another card." },
] as const

export function IntentScene() {
  const { ref, inView } = useScene(0.4)
  const [held, setHeld] = useState(false)
  const [step, setStep] = useLoop(intents.length, 2200, inView && !held)
  const { value, icon: Icon, title, text } = intents[step]
  return (
    <div ref={ref} className="flex w-full max-w-84 flex-col gap-4 px-4">
      <Tabs
        value={value}
        onValueChange={(next) => {
          setHeld(true)
          setStep(intents.findIndex((intent) => intent.value === next))
        }}
      >
        <TabsList aria-label="Meaning" className="w-full">
          {intents.map((intent) => (
            <TabsTrigger key={intent.value} value={intent.value}>
              {intent.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      {/* It changes on its own, so it isn't announced as an alert each time. */}
      <Alert role="presentation" variant="subtle" data-intent={value} className="transition-colors duration-slow">
        <Icon />
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription>{text}</AlertDescription>
      </Alert>
      <Badge aria-hidden="true" className="mx-auto font-mono">
        data-intent="{value}"
      </Badge>
    </div>
  )
}

/* No surprises: the last version and the new one, with what's different marked. */

export function ChecksScene() {
  const { ref, inView, state } = useScene(0.4)
  const version = (label: string, changed: boolean) => (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-6 p-4">
      <span className="text-label-xs text-muted-foreground">{label}</span>
      <Badge data-intent="success">Paid</Badge>
      <span className="relative">
        <Button tabIndex={-1} shape={changed ? "pill" : "rectangle"}>
          Pay now
        </Button>
        {changed && (
          <motion.span
            className="absolute -inset-2 rounded-lg border border-dashed border-site-measure bg-site-measure/10"
            initial={{ opacity: 0, scale: 1.15 }}
            animate={inView ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.5, ease, delay: 1.5 }}
          />
        )}
      </span>
    </div>
  )
  return (
    <div ref={ref} inert className="flex w-full max-w-84 flex-col items-center gap-4 px-4">
      <Card className="w-full flex-row gap-0 py-0">
        {version("Last version", false)}
        <Separator orientation="vertical" className="h-auto" />
        {version("New version", true)}
        {/* The check reads across both versions once. */}
        <motion.span
          className="absolute inset-y-0 w-16 bg-linear-to-r from-transparent to-background-brand/15 border-r border-ring"
          initial={{ left: "-20%", opacity: 0 }}
          animate={inView ? { left: ["-20%", "100%"], opacity: [1, 1, 0] } : undefined}
          transition={{ duration: 1.3, ease: "easeInOut", delay: 0.3 }}
        />
      </Card>
      <motion.div className="flex flex-wrap justify-center gap-2" variants={stagger(0.12, 1.9)} initial="hidden" animate={state}>
        <motion.span variants={pop}>
          <Badge data-intent="success">
            <CheckIcon />
            Badge is the same
          </Badge>
        </motion.span>
        <motion.span variants={pop}>
          <Badge data-intent="warning">Button changed</Badge>
        </motion.span>
      </motion.div>
    </div>
  )
}
