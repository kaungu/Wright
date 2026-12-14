import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../registry/base/table/table"
import { figmaUrl } from "./grid"

const invoices = [
  ["INV001", "Paid", "Credit Card", "$250.00"],
  ["INV002", "Pending", "PayPal", "$150.00"],
  ["INV003", "Unpaid", "Bank Transfer", "$350.00"],
  ["INV004", "Paid", "Credit Card", "$450.00"],
  ["INV005", "Paid", "PayPal", "$550.00"],
  ["INV006", "Pending", "Bank Transfer", "$200.00"],
  ["INV007", "Unpaid", "Credit Card", "$300.00"],
] as const

type Args = { showCaption: boolean; showFooter: boolean; selected: number }

/** shadcn's docs example, as Figma's Table: recent invoices. */
function Example({ showCaption, showFooter, selected }: Args) {
  return (
    <div className="w-144">
      <Table>
        {showCaption && <TableCaption>A list of your recent invoices.</TableCaption>}
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map(([invoice, status, method, amount], i) => (
            <TableRow key={invoice} data-state={i === selected ? "selected" : undefined}>
              <TableCell className="text-label-sm">{invoice}</TableCell>
              <TableCell>{status}</TableCell>
              <TableCell>{method}</TableCell>
              <TableCell className="text-right font-mono text-label-sm tabular-nums">{amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        {showFooter && (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3}>Total</TableCell>
              <TableCell className="text-right font-mono text-label-sm tabular-nums">$2,500.00</TableCell>
            </TableRow>
          </TableFooter>
        )}
      </Table>
    </div>
  )
}

const meta = {
  title: "Components/Table",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2447:1899") },
    pseudo: { hover: '[data-force="hover"]' },
    docs: {
      description: {
        component: `The Table from the Figma kit (Tables page: Table 2447:1899, Row 2447:1889, Cell 2447:1855, Head 2447:1829, Footer 2447:1890, Caption 2447:1897): shadcn's Table with Wright tokens. 40 head rows and 36 body rows with border-opaque lines, Paragraph/Small cells, Label/Small heads and footer, numbers right-aligned in Mono Label/Small (\`font-mono text-label-sm tabular-nums\`). A hovered row is background-secondary, a selected row (\`data-state="selected"\`) background-tertiary, and the footer background-secondary. Install with \`npx shadcn add kaungu/Wright/table\`. [Open in Figma](${figmaUrl("2447:1899")})`,
      },
    },
  },
  args: { showCaption: true, showFooter: true, selected: -1 },
  argTypes: {
    showCaption: { control: "boolean", description: "Figma Table.Caption" },
    showFooter: { control: "boolean", description: "Figma Table.Footer" },
    selected: { control: { type: "number", min: -1, max: 6 }, description: "Row in Figma State selected (-1: none)" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** Figma Table.Row State: default, hover (forced) and selected. */
export const RowStates: Story = {
  render: () => (
    <div className="w-144">
      <Table>
        <TableBody>
          {(["default", "hover", "selected"] as const).map((state) => (
            <TableRow
              key={state}
              data-force={state === "hover" ? "hover" : undefined}
              data-state={state === "selected" ? "selected" : undefined}
            >
              <TableCell className="w-[100px] text-label-sm">{state}</TableCell>
              <TableCell>Paid</TableCell>
              <TableCell>Credit Card</TableCell>
              <TableCell className="text-right font-mono text-label-sm tabular-nums">$250.00</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
}
