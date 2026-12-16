import { BellIcon, CreditCardIcon, UserIcon } from "lucide-react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsVertical() {
  return (
    <Tabs defaultValue="profile" orientation="vertical" className="w-full max-w-md flex-row gap-6">
      <TabsList variant="line">
        <TabsTrigger value="profile">
          <UserIcon />
          Profile
        </TabsTrigger>
        <TabsTrigger value="billing">
          <CreditCardIcon />
          Billing
        </TabsTrigger>
        <TabsTrigger value="alerts">
          <BellIcon />
          Notifications
        </TabsTrigger>
      </TabsList>
      <TabsContent value="profile" className="text-muted-foreground">Your name, photo and email.</TabsContent>
      <TabsContent value="billing" className="text-muted-foreground">Plan, cards and invoices.</TabsContent>
      <TabsContent value="alerts" className="text-muted-foreground">What we email you about.</TabsContent>
    </Tabs>
  )
}
