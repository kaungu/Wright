"use client"

import { useRef, useState } from "react"
import { ArrowRightIcon } from "lucide-react"
import { motion, useInView } from "motion/react"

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
      <Reveal className="mx-auto flex max-w-220 flex-col items-stretch gap-3 md:flex-row md:items-center md:gap-4">
        {steps.map(({ ask }, i) => (
          <div key={ask} className="contents">
            {i > 0 && <ArrowRightIcon aria-hidden="true" className="size-4 shrink-0 text-content-tertiary max-md:hidden" />}
            <button
              type="button"
              aria-pressed={i === step}
              onClick={() => {
                setHeld(true)
                setStep(i)
              }}
              className="site-raised-sm group flex h-13 shrink-0 items-center md:flex-1 gap-3 rounded-2xl pr-4 pl-3 text-left text-label-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-border-focus-ring aria-pressed:text-foreground"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted font-mono text-label-xs transition-colors duration-slow group-aria-pressed:bg-background-brand group-aria-pressed:text-content-on-color group-aria-pressed:shadow-bevel-brand">
                {i + 1}
              </span>
              “{ask}”
            </button>
          </div>
        ))}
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
