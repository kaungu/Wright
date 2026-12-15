import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function CardMedia() {
  return (
    <Card className="w-full max-w-xs">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/demo/mesh-2.svg" alt="" className="aspect-video w-full object-cover" />
      <CardHeader>
        <CardTitle>Design tokens 101</CardTitle>
        <CardDescription>How Wright turns Figma variables into CSS, in eight minutes.</CardDescription>
      </CardHeader>
      <CardContent>
        <Badge data-intent="brand">Video</Badge>
      </CardContent>
      <CardFooter>
        <Button size="sm" variant="outline" className="w-full">Watch</Button>
      </CardFooter>
    </Card>
  )
}
