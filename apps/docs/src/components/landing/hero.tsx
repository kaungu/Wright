"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ChevronRightIcon } from "lucide-react"
import { motion } from "motion/react"

import { Badge, BadgeDot } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ReactLogo, TailwindLogo } from "~/components/site/nav-icons"
import { installation } from "~/lib/links"
import { rise, stagger, useReducedMotion, Words } from "~/lib/motion"

const words = ["dashboards", "websites", "AI products", "dashboards"]

/**
 * The word in the headline, drawn as a selected layer in Figma: an outline, four handles and its size.
 * It's retyped once for each thing Wright is for, then stays on the first.
 */
function SelectedWord() {
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)
  const [shown, setShown] = useState(words[0])
  const [size, setSize] = useState<string>()
  const box = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (reduced || step === words.length - 1) return
    const next = words[step + 1]
    let length = shown.length
    let typing = false
    let id = setTimeout(tick, 2600)
    function tick() {
      if (typing) {
        length++
        setShown(next.slice(0, length))
        if (length === next.length) return setStep(step + 1)
      } else {
        length--
        // Never empty, so the selection keeps its height.
        typing = length === 1
        setShown(typing ? next.slice(0, 1) : words[step].slice(0, length))
      }
      id = setTimeout(tick, typing ? 55 : 28)
    }
    return () => clearTimeout(id)
    // `shown` changes while a word is typed, and only its length at the start of a step matters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, reduced])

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
        <span key={corner} className={`absolute size-2 border border-ring bg-site-card ${corner}`} />
      ))}
      <span className="absolute top-full left-1/2 mt-2 h-5 -translate-x-1/2 rounded-xs bg-background-brand px-1 py-0.5 font-mono text-label-xs tracking-normal whitespace-nowrap text-content-on-color tabular-nums">
        {size}
      </span>
    </span>
  )
}

export function Hero({ components }: { components: number }) {
  return (
    <motion.div
      className="flex flex-col items-center px-6 pt-16 text-center sm:pt-24"
      variants={stagger(0.06)}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={rise} data-reveal>
        <Badge variant="outline" size="md" className="max-sm:text-label-sm">
          <BadgeDot />
          {components} components, the same in Figma and React
        </Badge>
      </motion.div>
      <h1 className="mt-7 text-display-xs sm:text-display-md lg:text-hero">
        <span className="sr-only">The wright design system for dashboards, websites and AI products</span>
        <span aria-hidden="true" className="flex flex-col items-center gap-2 lg:gap-4">
          <span className="text-balance">
            <Words text="The wright design system" />
          </span>
          <motion.span className="flex items-center gap-2 sm:gap-3" variants={rise} data-reveal>
            for <SelectedWord />
          </motion.span>
        </span>
      </h1>
      <motion.p variants={rise} data-reveal className="mt-14 text-paragraph-lg text-balance text-muted-foreground">
        One Figma kit, one set of React components, one set of names.
      </motion.p>
      <motion.ul
        variants={rise}
        data-reveal
        className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-label-sm text-muted-foreground"
      >
        <li className="flex items-center gap-2">
          <ReactLogo className="size-5 text-foreground" />
          Built for React
        </li>
        <li aria-hidden="true" className="h-4 w-px bg-site-line" />
        <li className="flex items-center gap-2">
          <TailwindLogo className="size-5 text-foreground" />
          Styled with Tailwind CSS
        </li>
      </motion.ul>
      <motion.div variants={rise} data-reveal className="mt-8">
        <Button size="md" render={<Link href={installation} />} nativeButton={false}>
          Get started, it's free
          <ChevronRightIcon />
        </Button>
      </motion.div>
    </motion.div>
  )
}
