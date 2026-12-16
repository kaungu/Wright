import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const invoices = [
  { id: "INV-0142", client: "Kilimo Foods", status: "Paid", intent: "success", amount: 48000 },
  { id: "INV-0143", client: "Safari Logistics", status: "Pending", intent: "warning", amount: 12500 },
  { id: "INV-0144", client: "Mvua Studio", status: "Overdue", intent: "danger", amount: 9900 },
  { id: "INV-0145", client: "Tamu Bakery", status: "Paid", intent: "success", amount: 31200 },
]

const kes = (n: number) => `KES ${n.toLocaleString("en-KE")}`

export default function TableOverview() {
  return (
    <Table>
      <TableCaption>Invoices sent in December.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Client</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((inv) => (
          <TableRow key={inv.id}>
            <TableCell className="font-mono text-paragraph-xs">{inv.id}</TableCell>
            <TableCell>{inv.client}</TableCell>
            <TableCell>
              <Badge data-intent={inv.intent}>{inv.status}</Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">{kes(inv.amount)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right tabular-nums">{kes(invoices.reduce((s, i) => s + i.amount, 0))}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
