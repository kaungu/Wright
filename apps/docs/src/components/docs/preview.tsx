import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { highlight } from "~/lib/highlight"
import { PreviewTabs } from "~/components/docs/preview-tabs"

/**
 * A live example with its code. `file` is the demo's path under src/demos (without .tsx); the demo
 * itself is passed as children, so each page only loads the demos it shows.
 */
export async function Preview({
  file,
  children,
  className,
  align = "center",
}: {
  file: string
  children: React.ReactNode
  className?: string
  align?: "center" | "start"
}) {
  const source = (await readFile(join(process.cwd(), "src/demos", `${file}.tsx`), "utf8")).replaceAll("\r\n", "\n")
  const code = source.replace(/^"use client"\n+/, "").trim()
  const html = await highlight(code)
  return (
    <PreviewTabs code={code} html={html} align={align} className={className}>
      {children}
    </PreviewTabs>
  )
}
