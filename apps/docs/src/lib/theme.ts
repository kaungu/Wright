"use client"

import { useSyncExternalStore } from "react"

export type Theme = "light" | "dark"

/** Sets light or dark on the page and saves it for the next visit. */
export function setTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark")
  localStorage.setItem("wright-theme", theme)
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
  return () => observer.disconnect()
}

const getTheme = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light")

/** The theme on the page now. Every place that shows it stays in step, whichever one changed it. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => "light")
}
