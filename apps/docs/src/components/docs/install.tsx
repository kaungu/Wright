"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"
import { CopyButton } from "~/components/docs/copy-button"

const managers = {
  pnpm: (item: string) => `pnpm dlx shadcn@latest add kaungu/Wright/${item}`,
  npm: (item: string) => `npx shadcn@latest add kaungu/Wright/${item}`,
  yarn: (item: string) => `yarn dlx shadcn@latest add kaungu/Wright/${item}`,
  bun: (item: string) => `bunx --bun shadcn@latest add kaungu/Wright/${item}`,
}

type Manager = keyof typeof managers

/** The shadcn CLI command that installs a registry item, for each package manager. */
export function InstallCommand({ item }: { item: string }) {
  const [manager, setManager] = useState<Manager>("pnpm")
  const command = managers[manager](item)
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-border bg-background-secondary">
      <div className="flex h-10 items-center justify-between border-b border-border pr-2 pl-2">
        <div className="flex items-center gap-1">
          {(Object.keys(managers) as Manager[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setManager(m)}
              className={cn(
                "h-7 rounded-md px-2 font-mono text-label-xs outline-none transition-colors focus-visible:ring-3 focus-visible:ring-border-focus-ring",
                m === manager ? "bg-background text-foreground shadow-skeuo-secondary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {m}
            </button>
          ))}
        </div>
        <CopyButton value={command} />
      </div>
      <pre className="scrollbar-thin overflow-x-auto p-4 font-mono text-paragraph-xs">
        <code>
          <span className="text-content-brand">{command.split(" ")[0]}</span> {command.split(" ").slice(1).join(" ")}
        </code>
      </pre>
    </div>
  )
}
