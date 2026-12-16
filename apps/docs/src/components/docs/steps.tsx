/** Numbered steps with a line down the side, like AlignUI's installation steps. */
export function Steps({ children }: { children: React.ReactNode }) {
  return <div className="steps my-6 ml-3 border-l border-dashed border-border pl-8 [counter-reset:step]">{children}</div>
}

export function Step({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="relative pb-8 last:pb-0 [counter-increment:step]">
      <span className="absolute top-0 -left-[2.875rem] grid size-7 place-items-center rounded-full border border-border bg-background font-mono text-label-xs text-muted-foreground before:content-[counter(step)]" />
      <h3 className="pt-1 text-label-md" data-toc-skip>
        {title}
      </h3>
      <div className="mt-2 text-paragraph-md text-muted-foreground [&>div:first-child]:mt-3">{children}</div>
    </div>
  )
}
