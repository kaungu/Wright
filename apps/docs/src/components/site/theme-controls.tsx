"use client"

import { useEffect, useState } from "react"
import { CheckIcon, MoonIcon, SunIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

/** Light and dark, as in the Figma kit's colour modes. Saved for the next visit. */
export function ThemeToggle() {
  const [dark, setDark] = useState(false)
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), [])

  function toggle() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("wright-theme", next ? "dark" : "light")
  }

  return (
    <Button variant="ghost" size="icon-sm" onClick={toggle} aria-label={dark ? "Switch to light" : "Switch to dark"}>
      {dark ? <SunIcon /> : <MoonIcon />}
    </Button>
  )
}

// Figma's "8. Brand colour" collection: the colour behind the brand Button, focus rings and links.
const brands = [
  { value: "blue", label: "Blue", swatch: "#2563eb" },
  { value: "red", label: "Red", swatch: "#dc2626" },
  { value: "orange", label: "Orange", swatch: "#ea580c" },
  { value: "yellow", label: "Yellow", swatch: "#ca8a04" },
  { value: "green", label: "Green", swatch: "#16a34a" },
  { value: "purple", label: "Purple", swatch: "#9333ea" },
]

/** Switches the brand colour across the whole site, so every example shows it. */
export function BrandPicker() {
  const [brand, setBrand] = useState("blue")
  useEffect(() => setBrand(document.documentElement.dataset.brand ?? "blue"), [])

  function choose(value: string) {
    setBrand(value)
    document.documentElement.dataset.brand = value
    localStorage.setItem("wright-brand", value)
  }

  const current = brands.find((b) => b.value === brand) ?? brands[0]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Brand colour" />}>
        <span className="size-4 rounded-full bg-background-brand shadow-bevel-brand" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Brand colour</DropdownMenuLabel>
          {brands.map((b) => (
            <DropdownMenuItem key={b.value} onClick={() => choose(b.value)}>
              <span className="size-3 rounded-full" style={{ background: b.swatch }} />
              {b.label}
              {current.value === b.value && <CheckIcon className="ml-auto" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
