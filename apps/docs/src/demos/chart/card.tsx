import { TrendingUpIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import ChartArea from "~/demos/chart/area"

export default function ChartCard() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardDescription>Profit and loss, last 6 months</CardDescription>
        <CardTitle className="text-heading-xs tabular-nums">+ $1,663.00</CardTitle>
        <CardAction>
          <Badge variant="outline" data-intent="success">
            <TrendingUpIcon />
            +18.2%
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartArea colour="gain" className="h-44 w-full" />
      </CardContent>
    </Card>
  )
}
