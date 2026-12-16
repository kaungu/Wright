import { CircleCheckIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertOverview() {
  return (
    <Alert data-intent="success" className="max-w-md">
      <CircleCheckIcon />
      <AlertTitle>Payout sent</AlertTitle>
      <AlertDescription>KES 48,000 is on its way to your M-Pesa. It usually arrives within a few minutes.</AlertDescription>
    </Alert>
  )
}
