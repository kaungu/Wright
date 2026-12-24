"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { CalendarDaysIcon, Columns3Icon, FileSpreadsheetIcon, ListIcon, PauseIcon, PlayIcon, SearchIcon, SmartphoneIcon, TrendingUpIcon } from "lucide-react"
import { motion } from "motion/react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/input-group"
import { Item, ItemActions, ItemContent, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Kbd } from "@/components/ui/kbd"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { rise, stagger } from "~/lib/motion"
import { cn } from "@/lib/utils"

const SalesChart = dynamic(() => import("~/components/landing/sales-chart"), { ssr: false, loading: () => <div className="h-36" /> })

const kes = (amount: number) => `KSh ${amount.toLocaleString("en-US")}`

/* Sales: the tabs change the total and the chart. */

const periods = {
  week: { label: "Week", total: 84200, change: "12%", days: [["Mon", 9.1], ["Tue", 11.4], ["Wed", 8.6], ["Thu", 13.2], ["Fri", 16.8], ["Sat", 15.4], ["Sun", 9.7]] },
  month: { label: "Month", total: 341600, change: "8%", days: [["1–7", 72.4], ["8–14", 91.3], ["15–21", 93.7], ["22–28", 84.2]] },
  year: { label: "Year", total: 3920000, change: "21%", days: [["Q1", 760], ["Q2", 905], ["Q3", 1015], ["Q4", 1240]] },
} as const

function Sales() {
  const [period, setPeriod] = useState<keyof typeof periods>("week")
  const { total, change, days } = periods[period]
  return (
    <Card>
      <CardHeader>
        <CardDescription>Sales</CardDescription>
        <CardTitle className="text-heading-sm tabular-nums">{kes(total)}</CardTitle>
        <CardAction>
          <Badge data-intent="success">
            <TrendingUpIcon />
            {change}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Tabs value={period} onValueChange={(value) => setPeriod(value as keyof typeof periods)}>
          <TabsList aria-label="Period" className="w-full">
            {Object.entries(periods).map(([value, { label }]) => (
              <TabsTrigger key={value} value={value}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <SalesChart data={days.map(([label, sales]) => ({ label, sales: sales * 1000 }))} />
      </CardContent>
    </Card>
  )
}

function Views() {
  return (
    <Card size="sm">
      <CardContent className="flex items-center justify-between gap-3">
        <span className="text-label-sm">View</span>
        <ToggleGroup variant="outline" spacing={0} defaultValue={["board"]} aria-label="View">
          <ToggleGroupItem value="list" aria-label="List">
            <ListIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="board" aria-label="Board">
            <Columns3Icon />
          </ToggleGroupItem>
          <ToggleGroupItem value="calendar" aria-label="Calendar">
            <CalendarDaysIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      </CardContent>
    </Card>
  )
}

const people = [
  { name: "Amani Wanjiru", role: "Owner", src: "/demo/mesh-1.svg" },
  { name: "Jo Otieno", role: "Can edit", src: "/demo/mesh-2.svg" },
  { name: "Kofi Mensah", role: "Can view", src: "/demo/mesh-3.svg" },
]

function People() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team</CardTitle>
        <CardDescription>Three people work on this shop.</CardDescription>
      </CardHeader>
      <CardContent>
        <ItemGroup>
          {people.map((person) => (
            <Item key={person.name} size="sm" className="p-0">
              <ItemMedia>
                <Avatar>
                  <AvatarImage src={person.src} alt="" />
                  <AvatarFallback>W</AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{person.name}</ItemTitle>
              </ItemContent>
              <ItemActions>
                <Badge>{person.role}</Badge>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  )
}

/* An import that can be paused. */

function Import() {
  const [paused, setPaused] = useState(false)
  return (
    <Card size="sm">
      <CardContent>
        <Item size="sm" className="flex-nowrap p-0">
          <ItemMedia>
            <FeaturedIcon variant="subtle" data-intent="brand" size="md">
              <FileSpreadsheetIcon />
            </FeaturedIcon>
          </ItemMedia>
          <Progress value={64} className="min-w-0 flex-1">
            <ProgressLabel className="truncate">{paused ? "Import paused" : "Importing customers"}</ProgressLabel>
            <ProgressValue />
          </Progress>
          <ItemActions>
            <Button variant="outline" size="icon" aria-label={paused ? "Carry on" : "Pause"} onClick={() => setPaused(!paused)}>
              {paused ? <PlayIcon /> : <PauseIcon />}
            </Button>
          </ItemActions>
        </Item>
      </CardContent>
    </Card>
  )
}

/* Orders: the search box and the status filter work. */

const orders = [
  { id: "2048", name: "Kilimo Foods", status: "Paid", intent: "success", amount: 48000 },
  { id: "2047", name: "Safari Logistics", status: "Pending", intent: "warning", amount: 12500 },
  { id: "2046", name: "Mvua Studio", status: "Overdue", intent: "danger", amount: 9900 },
  { id: "2045", name: "Tamu Bakery", status: "Paid", intent: "success", amount: 31200 },
  { id: "2044", name: "Pwani Textiles", status: "Paid", intent: "success", amount: 22750 },
  { id: "2043", name: "Nuru Solar", status: "Pending", intent: "warning", amount: 64000 },
] as const
const statuses = [
  { value: "all", label: "All" },
  { value: "Paid", label: "Paid" },
  { value: "Pending", label: "Pending" },
  { value: "Overdue", label: "Overdue" },
]

function Orders() {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("all")
  const [picked, setPicked] = useState<string[]>(["2047"])
  const rows = orders.filter((order) => (status === "all" || order.status === status) && order.name.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <Card>
      <CardHeader>
        <CardTitle>Orders</CardTitle>
        <CardDescription>{picked.length ? `${picked.length} selected` : "Pick the ones to send a reminder for."}</CardDescription>
        <CardAction>
          <Button variant="brand" disabled={!picked.length}>
            Remind
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex gap-2">
          <InputGroup className="flex-1">
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput placeholder="Find a customer" aria-label="Find a customer" value={query} onChange={(event) => setQuery(event.target.value)} />
          </InputGroup>
          <Select items={statuses} value={status} onValueChange={(value) => setStatus(String(value))}>
            <SelectTrigger aria-label="Status" className="w-28">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statuses.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="min-h-76">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8">
                  <span className="sr-only">Select</span>
                </TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((order) => (
                <TableRow key={order.id} data-state={picked.includes(order.id) ? "selected" : undefined}>
                  <TableCell>
                    <Checkbox
                      aria-label={`Select ${order.name}`}
                      checked={picked.includes(order.id)}
                      onCheckedChange={(on) => setPicked(on ? [...picked, order.id] : picked.filter((id) => id !== order.id))}
                    />
                  </TableCell>
                  <TableCell>{order.name}</TableCell>
                  <TableCell>
                    <Badge data-intent={order.intent}>{order.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{kes(order.amount)}</TableCell>
                </TableRow>
              ))}
              {!rows.length && (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                    No orders match.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}

/* Checkout: the fields follow the way to pay. */

function Checkout() {
  const [method, setMethod] = useState("mpesa")
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pay {kes(4500)}</CardTitle>
        <CardDescription>Team plan, for January.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup className="gap-5">
          <RadioGroup value={method} onValueChange={(value) => setMethod(String(value))} aria-label="Pay with" className="gap-3">
            {[
              { value: "mpesa", label: "M-Pesa", text: "We send a prompt to your phone." },
              { value: "card", label: "Card", text: "Visa or Mastercard." },
            ].map((option) => (
              <Field key={option.value} orientation="horizontal">
                <RadioGroupItem value={option.value} id={`pay-${option.value}`} />
                <FieldContent>
                  <FieldLabel htmlFor={`pay-${option.value}`}>{option.label}</FieldLabel>
                  <FieldDescription>{option.text}</FieldDescription>
                </FieldContent>
              </Field>
            ))}
          </RadioGroup>
          <Field>
            <FieldLabel htmlFor="pay-number">{method === "mpesa" ? "Phone number" : "Card number"}</FieldLabel>
            <InputGroup>
              {method === "mpesa" && (
                <InputGroupAddon>
                  <InputGroupText>+254</InputGroupText>
                </InputGroupAddon>
              )}
              <InputGroupInput id="pay-number" inputMode="numeric" autoComplete="off" placeholder={method === "mpesa" ? "700 000 000" : "0000 0000 0000 0000"} />
            </InputGroup>
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button className="w-full">
          {method === "mpesa" && <SmartphoneIcon />}
          {method === "mpesa" ? "Send the prompt" : "Pay now"}
        </Button>
      </CardFooter>
    </Card>
  )
}

function Alerts() {
  const rows = [
    { id: "new-orders", label: "New orders", text: "As they come in." },
    { id: "low-stock", label: "Low stock", text: "When fewer than ten are left." },
  ]
  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        {rows.map((row, i) => (
          <div key={row.id} className="contents">
            {i > 0 && <Separator />}
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor={row.id}>{row.label}</FieldLabel>
                <FieldDescription>{row.text}</FieldDescription>
              </FieldContent>
              <Switch theme="brand" id={row.id} defaultChecked={i === 0} />
            </Field>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function Budget() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly budget</CardTitle>
        <CardAction>
          <Kbd>B</Kbd>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Slider defaultValue={[60]} aria-label="Monthly budget" />
      </CardContent>
    </Card>
  )
}

const column = "flex min-w-0 flex-col gap-3"

/**
 * Three columns of small screens, all made from Wright's components and all working. The last card of each column
 * fades away under the bar, so those can't be reached.
 */
export function Showcase() {
  return (
    <motion.div
      variants={stagger(0.08, 0.1)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="grid gap-3 md:grid-cols-2 lg:grid-cols-[1fr_1.35fr_1fr]"
    >
      <motion.div variants={rise} data-reveal className={column}>
        <Sales />
        <Views />
        <div inert className="max-md:hidden">
          <People />
        </div>
      </motion.div>
      <motion.div variants={rise} data-reveal className={cn(column, "max-lg:hidden")}>
        <Import />
        <Orders />
      </motion.div>
      <motion.div variants={rise} data-reveal className={column}>
        <Checkout />
        <div inert className="flex flex-col gap-3">
          <Alerts />
          <Budget />
        </div>
      </motion.div>
    </motion.div>
  )
}
