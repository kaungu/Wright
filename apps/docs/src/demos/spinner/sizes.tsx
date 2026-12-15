import { Spinner } from "@/components/ui/spinner"

const sizes = [
  { className: "size-3", px: 12 },
  { className: "size-4", px: 16 },
  { className: "size-5", px: 20 },
  { className: "size-6", px: 24 },
]

export default function SpinnerSizes() {
  return (
    <div className="flex items-end gap-8">
      {sizes.map((s) => (
        <div key={s.px} className="flex flex-col items-center gap-2">
          <Spinner className={s.className} />
          <span className="text-label-xs text-muted-foreground">{s.px}</span>
        </div>
      ))}
    </div>
  )
}
