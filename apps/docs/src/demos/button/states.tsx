import { Button } from "@/components/ui/button"

export default function ButtonStates() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>Enabled</Button>
      <Button disabled>Disabled</Button>
      <Button variant="outline" aria-invalid>
        Error
      </Button>
    </div>
  )
}
