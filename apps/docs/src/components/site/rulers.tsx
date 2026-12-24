"use client"

import { useEffect, useRef, useState } from "react"

const step = 80
const sides = ["left", "right"] as const

/**
 * The rulers on both edges of the window, after the altitude ruler in Prometheus: a slim strip with the numbers
 * turned on their side, a tag at the middle of the window with the reader's place on the page, and a line from
 * the start of the current section to it. Decoration only, so assistive tech skips them.
 */
export function Rulers() {
  const root = useRef<HTMLDivElement>(null)
  const lines = useRef<(HTMLSpanElement | null)[]>([])
  const tags = useRef<(HTMLSpanElement | null)[]>([])
  const [height, setHeight] = useState(1200)

  // Number the rulers as far as the page goes.
  useEffect(() => {
    const node = root.current
    if (!node) return
    const observer = new ResizeObserver(([entry]) => setHeight(entry.contentRect.height))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Written straight to the DOM, once a frame at most: this runs on every scroll.
  useEffect(() => {
    let frame = 0
    function draw() {
      frame = 0
      const here = Math.round(window.scrollY + window.innerHeight / 2)
      let start = 0
      for (const section of document.querySelectorAll("[data-ruler-stop]")) {
        const top = section.getBoundingClientRect().top + window.scrollY
        if (top <= here) start = Math.round(top)
      }
      for (const line of lines.current) {
        if (!line) continue
        line.style.top = `${start}px`
        line.style.height = `${here - start}px`
      }
      for (const tag of tags.current) if (tag) tag.textContent = here.toLocaleString("en-US")
    }
    function schedule() {
      frame ||= requestAnimationFrame(draw)
    }
    draw()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [height])

  const marks = Array.from({ length: Math.floor(height / step) }, (_, i) => (i + 1) * step)

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 hidden select-none lg:block">
      {sides.map((side, i) => {
        const left = side === "left"
        return (
          <div
            key={side}
            className={`absolute inset-y-0 w-6 border-border-translucent bg-background ${left ? "left-0 border-r" : "right-0 border-l"}`}
          >
            {marks.map((mark) => (
              <span key={mark} style={{ top: mark }} className="absolute inset-x-0">
                <span className={`absolute top-0 h-px w-1.5 bg-content-tertiary ${left ? "right-0" : "left-0"}`} />
                <span
                  className={`absolute top-0 flex -translate-y-1/2 rotate-180 font-mono text-ruler text-muted-foreground tabular-nums [writing-mode:vertical-rl] ${left ? "left-0.5" : "right-0.5"}`}
                >
                  {mark.toLocaleString("en-US")}
                </span>
              </span>
            ))}
            <span
              ref={(node) => {
                lines.current[i] = node
              }}
              className={`absolute w-0.75 rounded-full bg-background-brand ${left ? "right-0" : "left-0"}`}
            />
            {/* The strip fades out at the top and bottom of the window. */}
            <span className="fixed top-0 h-24 w-5.75 bg-linear-to-b from-background to-transparent" />
            <span className="fixed bottom-0 h-24 w-5.75 bg-linear-to-t from-background to-transparent" />
            <span
              className={`fixed top-1/2 flex -translate-y-1/2 items-center ${left ? "left-6" : "right-6 flex-row-reverse"}`}
            >
              <span className={`size-0 border-y-5 border-y-transparent ${left ? "border-r-6 border-r-background-brand" : "border-l-6 border-l-background-brand"}`} />
              <span
                ref={(node) => {
                  tags.current[i] = node
                }}
                className="rounded-sm bg-background-brand px-1.5 py-0.5 font-mono text-label-xs text-content-on-color tabular-nums"
              />
            </span>
          </div>
        )
      })}
    </div>
  )
}
