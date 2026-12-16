import { TriangleAlertIcon } from "lucide-react"

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export default function AlertActionDemo() {
  return (
    <Alert data-intent="warning" className="max-w-lg">
      <TriangleAlertIcon />
      <AlertTitle>Your card expires on 31 Dec</AlertTitle>
      <AlertDescription>Update it to keep your plan running without a break.</AlertDescription>
      <AlertAction>
        <Button variant="outline" size="xs">Update</Button>
      </AlertAction>
    </Alert>
  )
}
