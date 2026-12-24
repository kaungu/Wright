"use client"

import { useEffect, useRef, useState } from "react"

const step = 80
const sides = ["left", "right"] as const

/**
 * The rulers on both edges of the window, after the altitude ruler in Prometheus: a slim strip with the numbers
 * turned on their side, and a tag at the middle of the window with the reader's place on the page. Decoration
 * only, so assistive tech skips them.
 */
export function Rulers() {
  const root = useRef<HTMLDivElement>(null)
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
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 hidden select-none xl:block">
      {sides.map((side, i) => {
        const left = side === "left"
        return (
          <div
            key={side}
            className={`absolute inset-y-0 w-6 border-site-line bg-canvas ${left ? "left-0 border-r" : "right-0 border-l"}`}
          >
            {marks.map((mark) => (
              <span key={mark} style={{ top: mark }} className="absolute inset-x-0">
                <span className={`absolute top-0 h-px w-1.5 bg-content-tertiary/60 ${left ? "right-0" : "left-0"}`} />
                <span
                  className={`absolute top-0 flex -translate-y-1/2 rotate-180 font-mono text-label-xs text-content-tertiary tabular-nums [writing-mode:vertical-rl] ${left ? "left-0" : "right-0"}`}
                >
                  {mark.toLocaleString("en-US")}
                </span>
              </span>
            ))}
            {/* The strip fades out at the top and bottom of the window. */}
            <span className="fixed top-0 h-24 w-5.75 bg-linear-to-b from-canvas to-transparent" />
            <span className="fixed bottom-0 h-24 w-5.75 bg-linear-to-t from-canvas to-transparent" />
            <span
              className={`fixed top-1/2 flex -translate-y-1/2 items-center ${left ? "left-6" : "right-6 flex-row-reverse"}`}
            >
              <span className={`size-0 border-y-5 border-y-transparent ${left ? "border-r-6 border-r-foreground" : "border-l-6 border-l-foreground"}`} />
              <span
                ref={(node) => {
                  tags.current[i] = node
                }}
                className="rounded-sm bg-foreground px-1.5 py-0.5 font-mono text-label-xs text-background tabular-nums"
              />
            </span>
          </div>
        )
      })}
    </div>
  )
}
