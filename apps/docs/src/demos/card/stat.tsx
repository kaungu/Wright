import { TrendingUpIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const stats = [
  { label: "Revenue", value: "KES 4.2M", change: "+12.5%", note: "Up on last month" },
  { label: "Active users", value: "18,240", change: "+4.1%", note: "Steady growth" },
]

export default function CardStat() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {stats.map((s) => (
        <Card key={s.label} size="sm">
          <CardHeader>
            <CardDescription>{s.label}</CardDescription>
            <CardTitle className="text-heading-xs tabular-nums">{s.value}</CardTitle>
            <CardAction>
              <Badge variant="outline" data-intent="success">
                <TrendingUpIcon />
                {s.change}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="text-paragraph-xs text-muted-foreground">{s.note}</CardFooter>
        </Card>
      ))}
    </div>
  )
}
