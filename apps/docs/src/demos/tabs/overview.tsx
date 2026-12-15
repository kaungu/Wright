import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsOverview() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="invoices">Invoices</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="pt-2 text-muted-foreground">
        Acme Ltd has paid 12 invoices this year, KES 1.2M in total.
      </TabsContent>
      <TabsContent value="invoices" className="pt-2 text-muted-foreground">
        3 open invoices, 1 overdue.
      </TabsContent>
      <TabsContent value="activity" className="pt-2 text-muted-foreground">
        Last payment 2 Dec, by M-Pesa.
      </TabsContent>
    </Tabs>
  )
}
