import { cn } from "@/lib/utils"

/** A browser window drawn as a grey tray around a white sheet, or `bare` for cards that sit straight on the tray. */
export function Window({ address, actions, bare, className, children }: { address: string; actions?: React.ReactNode; bare?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("site-frame rounded-[1.75rem] p-2", className)}>
      <div className="grid h-10 grid-cols-[1fr_auto_1fr] items-center px-3 pb-2">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="truncate rounded-md bg-site-card px-4 py-1 text-label-xs text-muted-foreground shadow-(--site-paper-shadow)">
          {address}
        </span>
        <span className="flex justify-end">{actions}</span>
      </div>
      <div className={bare ? "px-1 pb-1 sm:px-2" : "site-paper overflow-hidden rounded-[1.25rem]"}>{children}</div>
    </div>
  )
}

/** Highlighted code with line numbers. The HTML comes from `highlight`, at build time. */
export function Code({ html, className, label }: { html: string; className?: string; label: string }) {
  return (
    <div
      role="region"
      aria-label={label}
      // Focusable so the code can be scrolled from the keyboard.
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      className={cn(
        "site-code scrollbar-thin overflow-auto py-5 font-mono text-paragraph-xs outline-none focus-visible:ring-3 focus-visible:ring-border-focus-ring focus-visible:ring-inset [&_code]:block [&_code]:w-max [&_code]:min-w-full [&_.line]:inline-block [&_.line]:w-full",
        className
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
