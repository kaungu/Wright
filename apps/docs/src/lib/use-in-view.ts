"use client"

import { useEffect, useRef, useState } from "react"

/** True while the element is on screen, so its animation only runs when someone can see it. */
export function useInView<T extends Element>(margin = "-15% 0px") {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: margin })
    observer.observe(node)
    return () => observer.disconnect()
  }, [margin])

  return [ref, inView] as const
}

/**
 * Steps from 0 to length - 1 and round again while `running`, waiting `waits[step]` milliseconds at each step.
 * Someone who asked their device for less motion stays on `still`, the step that says the most.
 */
export function useSteps(waits: readonly number[], running: boolean, still = 0) {
  const [step, setStep] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (!running || reduced) return
    const id = setTimeout(() => setStep((s) => (s + 1) % waits.length), waits[step])
    return () => clearTimeout(id)
  }, [running, reduced, step, waits])

  return reduced ? still : step
}
