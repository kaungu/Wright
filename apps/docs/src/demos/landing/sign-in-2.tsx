import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

export default function SignIn() {
  return (
    <Card className="w-full max-w-96">
      <CardHeader>
        <CardTitle>Welcome back</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Button variant="outline">Sign in with Google</Button>
        <Separator label="or" />
        <div className="grid gap-2">
          <Label htmlFor="email-2">Email</Label>
          <Input id="email-2" type="email" placeholder="you@example.com" />
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Sign in</Button>
      </CardFooter>
    </Card>
  )
}
