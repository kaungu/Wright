"use client"

import { useEffect, useRef, useState } from "react"

const step = 100

/**
 * The rulers on both edges of the box. They measure the page itself in pixels, and a brand-coloured
 * marker follows the pointer, as Figma's rulers do. Decoration only, so assistive tech skips them.
 */
export function Rulers() {
  const probe = useRef<HTMLDivElement>(null)
  const markers = useRef<(HTMLDivElement | null)[]>([])
  const [height, setHeight] = useState(1200)

  // Number the rulers as far as the page goes.
  useEffect(() => {
    const node = probe.current
    if (!node) return
    const observer = new ResizeObserver(([entry]) => setHeight(entry.contentRect.height))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Written straight to the DOM: this runs on every pointer move.
  useEffect(() => {
    let pointer = -1
    function draw() {
      const top = probe.current?.getBoundingClientRect().top ?? 0
      const y = Math.round(pointer - top)
      for (const marker of markers.current) {
        if (!marker) continue
        marker.style.opacity = pointer < 0 ? "0" : "1"
        marker.style.transform = `translateY(${y}px)`
        marker.lastElementChild!.textContent = String(y)
      }
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return
      pointer = event.clientY
      draw()
    }
    function leave() {
      pointer = -1
      draw()
    }
    function scroll() {
      if (pointer >= 0) draw()
    }
    window.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("scroll", scroll, { passive: true })
    document.documentElement.addEventListener("mouseleave", leave)
    return () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("scroll", scroll)
      document.documentElement.removeEventListener("mouseleave", leave)
    }
  }, [])

  const marks = Array.from({ length: Math.floor(height / step) }, (_, i) => (i + 1) * step)

  return (
    <div ref={probe} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden select-none xl:block">
      {(["left", "right"] as const).map((side, i) => (
        <div
          key={side}
          className={`absolute inset-y-0 w-(--ruler-width) overflow-hidden ${side === "left" ? "right-full" : "left-full"}`}
        >
          <div
            data-side={side}
            className={`ruler-ticks absolute inset-y-0 w-2 ${side === "left" ? "right-0" : "left-0"}`}
          />
          {marks.map((mark) => (
            <span
              key={mark}
              style={{ top: mark }}
              className={`absolute -translate-y-1/2 font-mono text-label-xs text-content-tertiary tabular-nums ${side === "left" ? "right-3" : "left-3"}`}
            >
              {mark}
            </span>
          ))}
          <div
            ref={(node) => {
              markers.current[i] = node
            }}
            className="absolute inset-x-0 top-0 opacity-0"
          >
            <span className="absolute inset-x-0 top-0 h-px bg-background-brand" />
            <span
              className={`absolute top-0 -translate-y-1/2 rounded-xs bg-background-brand px-1 font-mono text-label-xs text-content-on-color tabular-nums ${side === "left" ? "right-2" : "left-2"}`}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
