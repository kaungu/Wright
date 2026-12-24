"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"

import { Wordmark } from "~/components/site/logo"
import { useReducedMotion } from "~/lib/motion"

/** A small biplane in the shape of the Wright brothers' Flyer, seen from the side as it climbs. */
function Flyer(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 96 40" fill="currentColor" aria-hidden="true" {...props}>
      {/* Wings, front elevator, tail and skid */}
      <path d="M30 7C40 3 54 3 66 7C54 6 42 7 30 9ZM30 28C40 24 54 24 66 28C54 27 42 28 30 30ZM80 14C84 12 90 12 95 14C90 14 84 14 80 15.5ZM80 23C84 21 90 21 95 23C90 23 84 23 80 24.5ZM3 10L7 9V28L3 27Z" />
      <path
        d="M34 7V28M48 5V26M62 6V27M34 7L48 26M48 5L62 27M62 8L87 13M62 27L87 22M34 9L5 12M34 28L5 25M36 29C46 37 62 37 82 25"
        fill="none"
        stroke="currentColor"
        strokeWidth={0.7}
      />
    </svg>
  )
}

/**
 * The end of every page: the name in huge letters that slides up, and hills at dawn that rise in front of it as the
 * page ends. The movement is the footer's on Ebureau's home page; the place is ours, with a Flyer crossing it.
 */
export function FooterScene() {
  const root = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: root, offset: ["start end", "end end"] })
  const word = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [80, 0])
  const far = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [140, 0])
  const near = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [220, 0])

  return (
    <div ref={root} aria-hidden="true" className="relative h-[clamp(11rem,33vw,38rem)]">
      <span className="site-night absolute inset-x-0 -top-40 bottom-0" />
      <span className="site-stars absolute inset-x-0 -top-40 bottom-1/3" />
      <span className="site-flight absolute top-0 w-14 text-white/70 sm:w-24">
        <Flyer className="-rotate-6" />
      </span>
      <motion.div style={{ y: word }} className="absolute inset-x-0 top-0 px-[3%]">
        <Wordmark className="h-auto w-full text-white/10" />
      </motion.div>
      <motion.svg style={{ y: far }} viewBox="0 0 1440 300" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[52%] w-full">
        <path fill="#46506b" fillOpacity={0.7} d="M0 176C60 160 104 118 152 122S226 78 276 88s70 52 128 44 92-60 142-54 64 46 122 48 90-50 140-64 78 24 120 40 72-14 122-26 92 38 150 36 86-34 140-30 72 22 100 26V300H0Z" />
      </motion.svg>
      <motion.svg style={{ y: near }} viewBox="0 0 1440 300" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[42%] w-full">
        <path fill="#2a2f42" d="M0 190C90 150 170 176 250 150s150-70 250-58 150 78 262 74 170-88 288-92 170 66 250 62 110-24 140-34V300H0Z" />
        <path fill="#15171f" d="M0 246C120 206 236 236 372 214s214 28 340 22 206-64 338-52 214 58 390 34V300H0Z" />
      </motion.svg>
    </div>
  )
}
