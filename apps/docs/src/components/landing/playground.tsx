"use client"

import { useState } from "react"
import { ArrowRightIcon, ComponentIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { CopyButton } from "~/components/docs/copy-button"
import { FigmaLogo } from "~/components/site/nav-icons"

// Figma's property values next to the code's, as they are in the kit and the registry.
const variants = [
  { label: "Brand", value: "brand" },
  { label: "Default", value: "default" },
  { label: "Secondary", value: "secondary" },
  { label: "Outline", value: "outline" },
  { label: "Ghost", value: "ghost" },
  { label: "Destructive", value: "destructive" },
] as const
const sizes = [
  { label: "X Small", value: "xs" },
  { label: "Small", value: "sm" },
  { label: "Medium", value: "md" },
  { label: "Large", value: "lg" },
] as const
const colours = [
  { label: "Blue", value: "blue" },
  { label: "Red", value: "red" },
  { label: "Orange", value: "orange" },
  { label: "Yellow", value: "yellow" },
  { label: "Green", value: "green" },
  { label: "Purple", value: "purple" },
] as const

type Option = { readonly label: string; readonly value: string }

function Property({
  name,
  options,
  value,
  onChange,
  disabled,
}: {
  name: string
  options: readonly Option[]
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Label className="text-muted-foreground">{name}</Label>
      <Select items={options} value={value} onValueChange={(v) => v && onChange(v)} disabled={disabled}>
        <SelectTrigger size="sm" className="w-36" aria-label={name}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

/** One Button, seen from both sides: Figma's properties on the left, the code they stand for on the right. */
export function Playground() {
  const [variant, setVariant] = useState<(typeof variants)[number]["value"]>("brand")
  const [size, setSize] = useState<(typeof sizes)[number]["value"]>("md")
  const [colour, setColour] = useState("blue")
  const [disabled, setDisabled] = useState(false)

  const props = [
    variant !== "default" && ["variant", variant],
    size !== "sm" && ["size", size],
  ].filter(Boolean) as [string, string][]
  const branded = variant === "brand" && colour !== "blue"
  const code = `${branded ? `<div data-brand="${colour}">\n  ` : ""}<Button${props.map(([k, v]) => ` ${k}="${v}"`).join("")}${disabled ? " disabled" : ""}>\n${branded ? "    " : "  "}Continue\n${branded ? "  " : ""}</Button>${branded ? "\n</div>" : ""}`

  return (
    <div className="grid border-t border-border lg:grid-cols-[20rem_minmax(0,1fr)]">
      <div className="flex flex-col border-border max-lg:order-2 max-lg:border-t lg:border-r">
        <div className="flex h-12 items-center gap-2 border-b border-border px-6 text-label-xs text-muted-foreground">
          <FigmaLogo className="size-3" />
          In Figma
        </div>
        <div className="flex flex-1 flex-col gap-4 p-6">
          <p className="mb-2 flex items-center gap-2 text-label-sm">
            <ComponentIcon className="size-4 text-muted-foreground" />
            Button
          </p>
          <Property name="Variant" options={variants} value={variant} onChange={(v) => setVariant(v as typeof variant)} />
          <Property name="Size" options={sizes} value={size} onChange={(v) => setSize(v as typeof size)} />
          <Property name="Brand colour" options={colours} value={colour} onChange={setColour} disabled={variant !== "brand"} />
          <div className="flex h-8 items-center justify-between gap-4">
            <Label htmlFor="playground-disabled" className="text-muted-foreground">Disabled</Label>
            <Switch id="playground-disabled" checked={disabled} onCheckedChange={setDisabled} />
          </div>
        </div>
      </div>

      <div className="grid min-w-0 grid-rows-[minmax(16rem,1fr)_auto]">
        <div
          data-brand={colour}
          className="flex items-center justify-center bg-background-secondary bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[20px_20px] bg-center p-6"
        >
          <Button variant={variant} size={size} disabled={disabled}>
            Continue
            <ArrowRightIcon />
          </Button>
        </div>
        <div className="border-t border-border">
          <div className="flex h-12 items-center justify-between border-b border-border pr-4 pl-6 text-label-xs text-muted-foreground">
            In code
            <CopyButton value={code} />
          </div>
          <pre className="h-36 overflow-x-auto p-6 font-mono text-paragraph-sm">
            <code>
              {code.split(/("[^"]*")/).map((part, i) =>
                part.startsWith('"') ? (
                  <span key={i} className="text-content-brand">
                    {part}
                  </span>
                ) : (
                  part
                )
              )}
            </code>
          </pre>
        </div>
      </div>
    </div>
  )
}
