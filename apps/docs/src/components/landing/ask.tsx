"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "motion/react"

import { Badge } from "@/components/ui/badge"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Code, Window } from "~/components/landing/window"
import { RailFork } from "~/components/site/rail"
import SignIn1 from "~/demos/landing/sign-in-1"
import SignIn2 from "~/demos/landing/sign-in-2"
import SignIn3 from "~/demos/landing/sign-in-3"
import { ease, Reveal, useLoop } from "~/lib/motion"
import { cn } from "@/lib/utils"

const steps = [
  { ask: "Make a sign-in form", Demo: SignIn1 },
  { ask: "Let people use Google", Demo: SignIn2 },
  { ask: "Give it our purple", Demo: SignIn3 },
]

/** Three requests, one after another, and what each one does to the code and the screen. */
export function Ask({ code }: { code: string[] }) {
  const root = useRef<HTMLDivElement>(null)
  const inView = useInView(root, { amount: 0.4 })
  const [held, setHeld] = useState(false)
  const [step, setStep] = useLoop(steps.length, 4200, inView && !held)

  return (
    <div ref={root} className="mt-12" onPointerEnter={() => setHeld(true)} onFocus={() => setHeld(true)}>
      <Reveal>
        <ToggleGroup
          variant="outline"
          size="lg"
          spacing={3}
          value={[String(step)]}
          onValueChange={([next]) => {
            setHeld(true)
            if (next) setStep(Number(next))
          }}
          aria-label="Requests"
          className="mx-auto max-md:w-full max-md:flex-col max-md:items-stretch"
        >
          {steps.map(({ ask }, i) => (
            <ToggleGroupItem key={ask} value={String(i)} className="gap-2 bg-background max-md:justify-start">
              <Badge variant={i === step ? "solid" : "subtle"} data-intent={i === step ? "brand" : undefined}>
                {i + 1}
              </Badge>
              “{ask}”
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </Reveal>
      <RailFork className="mx-auto max-w-150 py-3" />
      <Reveal amount={0.2} className="max-md:mt-6">
        <Window address="sign-in.tsx">
          <div className="grid lg:h-140 lg:grid-cols-2">
            <Code key={step} html={code[step]} label={`Code after “${steps[step].ask}”`} className="border-border max-lg:order-2 max-lg:max-h-80 max-lg:border-t lg:border-r" />
            <div className="site-dots grid place-items-center overflow-hidden p-6 max-lg:h-108">
              {steps.map(({ ask, Demo }, i) => (
                <motion.div
                  key={ask}
                  inert={i !== step}
                  className={cn("col-start-1 row-start-1 flex w-full justify-center", i !== step && "pointer-events-none")}
                  initial={false}
                  animate={{ opacity: i === step ? 1 : 0, y: i === step ? 0 : i < step ? -16 : 16, scale: i === step ? 1 : 0.98 }}
                  transition={{ duration: i === step ? 0.6 : 0.2, ease, delay: i === step ? 0.12 : 0 }}
                >
                  <Demo />
                </motion.div>
              ))}
            </div>
          </div>
        </Window>
      </Reveal>
    </div>
  )
}
