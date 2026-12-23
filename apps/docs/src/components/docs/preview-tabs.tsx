"use client"

import { useState } from "react"
import { CodeIcon, EyeIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { CopyButton } from "~/components/docs/copy-button"

export function PreviewTabs({
  code,
  html,
  align,
  className,
  children,
}: {
  code: string
  html: string
  align: "center" | "start"
  className?: string
  children: React.ReactNode
}) {
  const [tab, setTab] = useState<"preview" | "code">("preview")
  const tabClass = (on: boolean) =>
    cn(
      "flex h-7 items-center gap-1.5 rounded-md px-2.5 text-label-xs outline-none transition-colors focus-visible:ring-3 focus-visible:ring-border-focus-ring",
      on ? "bg-background text-foreground shadow-skeuo-secondary" : "text-muted-foreground hover:text-foreground"
    )

  return (
    <div data-preview className="not-prose my-6">
      <div className="mb-2 flex items-center justify-between">
        <div role="tablist" className="flex items-center gap-1 rounded-lg bg-muted p-0.5">
          <button role="tab" aria-selected={tab === "preview"} className={tabClass(tab === "preview")} onClick={() => setTab("preview")}>
            <EyeIcon className="size-3" />
            Preview
          </button>
          <button role="tab" aria-selected={tab === "code"} className={tabClass(tab === "code")} onClick={() => setTab("code")}>
            <CodeIcon className="size-3" />
            Code
          </button>
        </div>
        <CopyButton value={code} />
      </div>
      {tab === "preview" ? (
        <div
          className={cn(
            "scrollbar-thin flex min-h-64 flex-wrap gap-4 overflow-x-auto rounded-2xl border border-border bg-background p-8",
            "bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[16px_16px]",
            align === "center" ? "items-center justify-center" : "items-start justify-start",
            className
          )}
        >
          {children}
        </div>
      ) : (
        <div
          className="scrollbar-thin max-h-[32rem] overflow-auto rounded-2xl border border-border bg-background-secondary p-5 font-mono text-paragraph-xs"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )}
    </div>
  )
}
