"use client"

import { BitcoinIcon, DollarSignIcon, EuroIcon } from "lucide-react"

import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select"

const accounts = [
  { label: "USD wallet", value: "usd", icon: DollarSignIcon, description: "$4,210.55 available" },
  { label: "EUR wallet", value: "eur", icon: EuroIcon, description: "€1,038.20 available" },
  { label: "BTC wallet", value: "btc", icon: BitcoinIcon, description: "0.0412 BTC available" },
]

export default function SelectRichItems() {
  return (
    <Select items={accounts} defaultValue="usd">
      <SelectTrigger className="w-64" aria-label="Pay from">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {accounts.map((a, i) => (
          <div key={a.value} className="contents">
            {i === 2 && <SelectSeparator />}
            <SelectItem value={a.value}>
              <a.icon />
              <span className="flex flex-col">
                <span>{a.label}</span>
                <span className="text-paragraph-xs text-muted-foreground">{a.description}</span>
              </span>
            </SelectItem>
          </div>
        ))}
      </SelectContent>
    </Select>
  )
}
