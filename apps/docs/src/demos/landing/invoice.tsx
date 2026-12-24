import { DownloadIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function Invoice() {
  return (
    <Card className="w-full max-w-96">
      <CardHeader>
        <CardDescription>December invoice</CardDescription>
        <CardTitle className="text-heading-lg">$240.00</CardTitle>
        <CardAction>
          <Badge data-intent="success">Paid</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="text-muted-foreground">
        Team plan, 10 people. Paid by card on 1 December.
      </CardContent>
      <CardFooter className="gap-2">
        <Button className="flex-1">See the invoice</Button>
        <Button variant="outline" size="icon" aria-label="Download">
          <DownloadIcon />
        </Button>
      </CardFooter>
    </Card>
  )
}
