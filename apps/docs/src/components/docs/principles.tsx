/** A component's principles: two or three short beliefs, as cards. */
export function Principles({ items }: { items: { title: string; description: string }[] }) {
  return (
    <div className="my-6 grid gap-4 sm:grid-cols-3">
      {items.map((item, i) => (
        <div key={item.title} className="rounded-xl border border-border p-5">
          <span className="font-mono text-label-xs text-content-tertiary">0{i + 1}</span>
          <p className="mt-3 text-label-md">{item.title}</p>
          <p className="mt-2 text-paragraph-sm text-muted-foreground">{item.description}</p>
        </div>
      ))}
    </div>
  )
}
