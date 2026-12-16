import { InfoIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertTitleOnly() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Alert>
        <InfoIcon />
        <AlertTitle>Prices include 16% VAT.</AlertTitle>
      </Alert>
      <Alert>
        <AlertTitle>Scheduled maintenance</AlertTitle>
        <AlertDescription>Payouts pause on Sunday from 2 to 4 AM. Everything else keeps working.</AlertDescription>
      </Alert>
    </div>
  )
}
