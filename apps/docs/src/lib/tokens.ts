import { readFileSync } from "node:fs"
import { join } from "node:path"

// The Figma export in packages/tokens, read at build time. Foundation pages are drawn from it, so they
// change when the tokens are re-exported, never by hand.

export type Token = { id: string; name: string; type: string; code: string; hidden?: boolean; values: unknown[] }
type Collection = { name: string; modes: string[]; variables: Token[] }
export type TextStyle = { name: string; fontFamily: string; fontWeightValue: number; fontSize: number; lineHeight: number; letterSpacingPercent?: number }
export type EffectStyle = { name: string; effects: { type: string; x: number; y: number; blur: number; spread: number }[] }

type Tokens = { source: { exported: string }; collections: Collection[]; textStyles: TextStyle[]; effectStyles: EffectStyle[] }

let cache: Tokens | undefined
export function tokens(): Tokens {
  cache ??= JSON.parse(readFileSync(join(process.cwd(), "../../packages/tokens/tokens.json"), "utf8"))
  return cache!
}

export function collection(name: string) {
  const found = tokens().collections.find((c) => c.name === name)
  if (!found) throw new Error(`No token collection "${name}"`)
  return found
}

/** "Colors/Background/background-secondary (50)" → "background-secondary" */
export function shortName(name: string) {
  return name.split("/").at(-1)!.replace(/\s*\(.*\)$/, "")
}

/** "{Colors/Neutral/50}" → "Neutral 50"; a raw value is returned as text. */
export function aliasLabel(value: unknown) {
  if (typeof value !== "string" || !value.startsWith("{")) return String(value)
  const parts = value.slice(1, -1).split("/")
  if (parts[0] === "Colors") parts.shift()
  return parts
    .map((p) => p.replace(/\s*\(.*\)$/, ""))
    .join(" ")
    .replace(/^Alpha /, "")
}

/** The CSS variable a token's code syntax names: "var(--muted)" → "muted". */
export function cssVar(code: string) {
  return code.match(/^var\(--([\w-]+)\)$/)?.[1]
}
