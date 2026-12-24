import { FancyButton } from "@/components/ui/fancy-button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function CardOverview() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Sign in to your account</CardTitle>
        <CardDescription>Enter your email to get a sign-in link.</CardDescription>
        <CardAction>
          <FancyButton variant="link" size="sm">Sign up</FancyButton>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          <Label htmlFor="card-email">Email</Label>
          <Input id="card-email" type="email" placeholder="you@company.com" />
        </div>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <FancyButton variant="outline" size="sm">Cancel</FancyButton>
        <FancyButton size="sm">Send link</FancyButton>
      </CardFooter>
    </Card>
  )
}
