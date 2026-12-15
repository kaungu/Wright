import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsVariants() {
  return (
    <div className="flex flex-col items-center gap-8">
      {(["default", "line"] as const).map((variant) => (
        <div key={variant} className="flex flex-col items-center gap-3">
          <Tabs defaultValue="all">
            <TabsList variant={variant}>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="paid">Paid</TabsTrigger>
              <TabsTrigger value="open">Open</TabsTrigger>
              <TabsTrigger value="draft" disabled>
                Draft
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <span className="text-label-xs text-muted-foreground">{variant}</span>
        </div>
      ))}
    </div>
  )
}
