import { highlight } from "~/lib/highlight"
import { CopyButton } from "~/components/docs/copy-button"
import { cn } from "@/lib/utils"

/** A highlighted code block with a title bar and a copy button. */
export async function CodeBlock({
  code,
  lang = "tsx",
  title,
  className,
}: {
  code: string
  lang?: string
  title?: string
  className?: string
}) {
  const html = await highlight(code, lang)
  return (
    <div className={cn("my-6 overflow-hidden rounded-xl border border-border bg-background-secondary", className)}>
      <div className="flex h-10 items-center justify-between border-b border-border pr-2 pl-4">
        <span className="font-mono text-label-xs text-muted-foreground">{title ?? lang}</span>
        <CopyButton value={code.trimEnd()} />
      </div>
      <div
        className="scrollbar-thin max-h-[32rem] overflow-auto p-4 font-mono text-paragraph-xs"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}
