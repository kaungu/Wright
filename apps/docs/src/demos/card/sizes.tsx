import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function CardSizes() {
  return (
    <div className="grid w-full gap-6 sm:grid-cols-2">
      {(["default", "sm"] as const).map((size) => (
        <Card key={size} size={size}>
          <CardHeader>
            <CardTitle>{size === "default" ? "Default · 24" : "Small · 16"}</CardTitle>
            <CardDescription>Spacing between parts and around the edge.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-16 rounded-md bg-muted" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
