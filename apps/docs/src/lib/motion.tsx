"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { animate, motion, MotionConfig, useInView, type Variants } from "motion/react"

// The site's movement: the same curves, distances and springs as Ebureau's home page.

export const ease = [0.22, 1, 0.36, 1] as const

const timed = (duration: number, delay?: number) => ({ duration, ease, ...(delay !== undefined && { delay }) })

/** Fades in and rises: section headings and cards. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (delay?: number) => ({ opacity: 1, y: 0, transition: timed(0.8, delay) }),
}

/** A word coming into focus. The blur is dropped at the end, because it leaves text soft on Windows. */
export const focusIn: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(10px)" },
  show: (delay?: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: timed(0.7, delay),
    transitionEnd: { filter: "none" },
  }),
}

/** A small pop: icons, ticks and badges. */
export const pop: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: (delay?: number) => ({
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 420, damping: 22, ...(delay !== undefined && { delay }) },
  }),
}

/** Slides in from the left: rows in a list. */
export const slide: Variants = {
  hidden: { opacity: 0, x: -20 },
  show: (delay?: number) => ({ opacity: 1, x: 0, transition: timed(0.6, delay) }),
}

/** A parent that shows its children one after another. */
export const stagger = (each = 0.08, first = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren: first } },
})

/** Follows the visitor's reduced motion setting: things still fade, but nothing travels. */
export function SiteMotion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

/** Shows its content the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0, amount = 0.3 }: { children: ReactNode; className?: string; delay?: number; amount?: number }) {
  return (
    <motion.div
      className={className}
      variants={rise}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      custom={delay}
      data-reveal
    >
      {children}
    </motion.div>
  )
}

/** Words that come into focus one after another. The parent sets the stagger. */
export function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i, all) => (
    <span key={i}>
      <motion.span className="inline-block" variants={focusIn} data-reveal>
        {word}
      </motion.span>
      {i < all.length - 1 && " "}
    </span>
  ))
}

/** False on the server and the first render, then the visitor's setting. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])
  return reduced
}

/** "hidden" until the drawing is half on screen, then "show", once. */
export function useScene<T extends Element = HTMLDivElement>(amount = 0.5) {
  const ref = useRef<T>(null)
  const inView = useInView(ref, { once: true, amount })
  return { ref, inView, state: inView ? "show" : "hidden" }
}

/** Types `text` once `play` is true. Everyone who asked for less motion gets the whole sentence. */
export function useTyped(text: string, play: boolean, { speed = 0.035, delay = 0 } = {}) {
  const reduced = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!play || reduced) return
    const controls = animate(0, text.length, {
      duration: text.length * speed,
      delay,
      ease: "linear",
      onUpdate: (value) => setCount(Math.round(value)),
    })
    return () => controls.stop()
  }, [play, reduced, text, speed, delay])

  const shown = reduced ? text.length : count
  return { typed: text.slice(0, shown), done: shown >= text.length }
}

/** Counts from 0 to length - 1 and round again while `running`, waiting `wait` milliseconds at each step. */
export function useLoop(length: number, wait: number, running: boolean) {
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (!running || reduced) return
    const id = setTimeout(() => setStep((s) => (s + 1) % length), wait)
    return () => clearTimeout(id)
  }, [length, wait, running, reduced, step])
  return [step, setStep] as const
}
