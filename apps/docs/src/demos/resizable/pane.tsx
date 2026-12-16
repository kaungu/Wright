export function Pane({ label }: { label: string }) {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <span className="text-label-md text-foreground">{label}</span>
    </div>
  )
}
