"use client"

import { useState } from "react"
import { ArrowUpRightIcon, DownloadIcon, TrendingUpIcon } from "lucide-react"

import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge, BadgeDot } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import ChartArea from "~/demos/chart/area"

const periods = [
  { label: "Last 6 months", value: "6m" },
  { label: "Last 12 months", value: "12m" },
]

const invoices = [
  { id: "INV-2041", customer: "Savanna Foods", status: "Paid", intent: "success", amount: "$4,200.00" },
  { id: "INV-2040", customer: "Mara Logistics", status: "Pending", intent: "warning", amount: "$1,850.00" },
  { id: "INV-2039", customer: "Lakeside Clinic", status: "Overdue", intent: "danger", amount: "$960.00" },
  { id: "INV-2038", customer: "Karen Studio", status: "Paid", intent: "success", amount: "$2,400.00" },
  { id: "INV-2037", customer: "Tana Outdoor", status: "Paid", intent: "success", amount: "$1,125.00" },
]

const team = [
  { name: "Amani Wanjiru", role: "Finance", src: "/demo/mesh-1.svg", initials: "AW", intent: "success", status: "Online" },
  { name: "Jo Otieno", role: "Support", src: "/demo/mesh-2.svg", initials: "JO", intent: "warning", status: "Away" },
  { name: "Kofi Mensah", role: "Operations", src: "/demo/mesh-3.svg", initials: "KM", intent: "neutral", status: "Offline" },
]

export function DashboardScene() {
  const [limit, setLimit] = useState(2500)

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="lg:col-span-8">
        <CardHeader>
          <CardDescription>Revenue</CardDescription>
          <CardTitle className="font-mono text-heading-sm tabular-nums">$48,290.00</CardTitle>
          <CardAction className="flex items-center gap-2">
            <Badge data-intent="success" className="max-sm:hidden">
              <TrendingUpIcon />
              18.2%
            </Badge>
            <Select items={periods} defaultValue="6m">
              <SelectTrigger size="sm" aria-label="Period">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {periods.map((p) => (
                  <SelectItem key={p.value} value={p.value}>
                    {p.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardAction>
        </CardHeader>
        <CardContent>
          <ChartArea className="h-52 w-full" />
        </CardContent>
      </Card>

      <Card className="lg:col-span-4">
        <CardHeader>
          <CardTitle>Spending</CardTitle>
          <CardDescription>Set how much a card can spend a day.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-label-sm">Daily limit</span>
              <span className="font-mono text-label-sm tabular-nums">${limit.toLocaleString("en-US")}</span>
            </div>
            <Slider
              aria-label="Daily limit"
              value={[limit]}
              onValueChange={(v) => setLimit(Array.isArray(v) ? v[0] : (v as number))}
              min={500}
              max={5000}
              step={100}
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="scene-online">Online payments</Label>
            <Switch id="scene-online" defaultChecked />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="scene-abroad">Payments abroad</Label>
            <Switch id="scene-abroad" />
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full">Save changes</Button>
        </CardFooter>
      </Card>

      <Card className="lg:col-span-8">
        <CardHeader>
          <CardTitle>Recent invoices</CardTitle>
          <CardDescription>5 of 128</CardDescription>
          <CardAction>
            <Button variant="outline" size="sm">
              <DownloadIcon />
              Export
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-mono text-label-sm">{row.id}</TableCell>
                  <TableCell>{row.customer}</TableCell>
                  <TableCell>
                    <Badge data-intent={row.intent}>
                      <BadgeDot />
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono text-label-sm tabular-nums">{row.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-4 max-lg:sm:grid-cols-2 lg:col-span-4">
        <Card>
          <CardHeader>
            <CardTitle>Team</CardTitle>
            <CardAction>
              <Button variant="ghost" size="xs">
                Invite
                <ArrowUpRightIcon />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-4">
              {team.map((p) => (
                <li key={p.name} className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={p.src} alt="" />
                    <AvatarFallback>{p.initials}</AvatarFallback>
                    <AvatarBadge data-intent={p.intent} aria-label={p.status} />
                  </Avatar>
                  <span className="text-label-sm">{p.name}</span>
                  <span className="ml-auto text-paragraph-sm text-muted-foreground">{p.role}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card className="justify-center">
          <CardContent>
            <Progress value={72}>
              <ProgressLabel>Quarterly goal</ProgressLabel>
              <ProgressValue />
            </Progress>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
