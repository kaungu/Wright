import { CircleCheckIcon, InfoIcon, OctagonXIcon, SparklesIcon, TriangleAlertIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const intents = [
  { intent: "neutral", icon: InfoIcon, title: "New invoices are monthly", text: "We send them on the 1st." },
  { intent: "brand", icon: SparklesIcon, title: "Reports are here", text: "Export any table as a PDF." },
  { intent: "success", icon: CircleCheckIcon, title: "Payment received", text: "Invoice INV-0142 is paid." },
  { intent: "warning", icon: TriangleAlertIcon, title: "Card expires soon", text: "Update it before 31 Dec." },
  { intent: "danger", icon: OctagonXIcon, title: "Payment failed", text: "The bank declined the card." },
] as const

export default function AlertVariants() {
  return (
    <div className="grid w-full gap-6 md:grid-cols-2">
      {(["outline", "subtle"] as const).map((variant) => (
        <div key={variant} className="flex flex-col gap-3">
          <span className="text-label-xs text-muted-foreground">{variant}</span>
          {intents.map(({ intent, icon: Icon, title, text }) => (
            <Alert key={intent} variant={variant} data-intent={intent}>
              <Icon />
              <AlertTitle>{title}</AlertTitle>
              <AlertDescription>{text}</AlertDescription>
            </Alert>
          ))}
        </div>
      ))}
    </div>
  )
}
