import { Button } from "@/components/ui/button"

export default function ButtonDocked() {
  return (
    <div className="flex h-80 w-72 flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-lg">
      <div className="flex-1 space-y-2 p-5">
        <p className="text-label-md">Review your order</p>
        <p className="text-paragraph-sm text-muted-foreground">Two items, delivered tomorrow.</p>
      </div>
      <div className="border-t border-border p-4">
        <Button size="docked" variant="brand">
          Place order
        </Button>
      </div>
    </div>
  )
}
