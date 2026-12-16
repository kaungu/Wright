import { createHighlighter, type Highlighter } from "shiki"

// One highlighter for the whole build. Code is coloured at build time, so pages ship no highlighter.
let highlighter: Promise<Highlighter> | undefined

export async function highlight(code: string, lang = "tsx") {
  highlighter ??= createHighlighter({
    themes: ["github-light", "github-dark"],
    langs: ["tsx", "ts", "bash", "css", "json"],
  })
  const h = await highlighter
  return h.codeToHtml(code.trimEnd(), {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
  })
}
