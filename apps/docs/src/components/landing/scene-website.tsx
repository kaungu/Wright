"use client"

import { useState } from "react"
import { CheckIcon, MailIcon } from "lucide-react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useMounted } from "~/lib/use-mounted"

const includes = ["Every plan feature", "Up to 20 people", "Reply within 4 hours"]
const questions = [
  { q: "Can I change plan later?", a: "Yes. Switch at any time and pay the difference." },
  { q: "Do you offer refunds?", a: "Ask within 14 days and we'll refund the full amount." },
  { q: "Is my data safe?", a: "It's encrypted, and you can export or delete it whenever you like." },
]

function BookingCard() {
  const mounted = useMounted()
  const [date, setDate] = useState<Date | undefined>()
  return (
    <Card className="lg:col-span-4">
      <CardHeader>
        <CardTitle>Book a visit</CardTitle>
        <CardDescription>Pick a day that works for you.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 justify-center">
        {/* The month depends on today, so it's drawn in the browser. */}
        {mounted ? (
          <Calendar mode="single" selected={date} onSelect={setDate} className="p-0" />
        ) : (
          <div className="h-72" />
        )}
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full" disabled={!date}>
          {date ? `Book ${date.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}` : "Choose a day"}
        </Button>
      </CardFooter>
    </Card>
  )
}

export function WebsiteScene() {
  const [billing, setBilling] = useState<string[]>(["yearly"])
  const yearly = billing[0] !== "monthly"

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="lg:col-span-4">
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>It takes about a minute.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-4">
          <Button variant="outline">Continue with Google</Button>
          <Separator label="or" />
          <div className="grid gap-2">
            <Label htmlFor="scene-name">Name</Label>
            <Input id="scene-name" placeholder="Amani Wanjiru" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="scene-email">Email</Label>
            <Input id="scene-email" type="email" placeholder="amani@example.com" />
          </div>
          <div className="flex items-center gap-3">
            <Checkbox id="scene-news" defaultChecked />
            <Label htmlFor="scene-news">Send me product news</Label>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="brand" className="w-full">
            Create account
          </Button>
        </CardFooter>
      </Card>

      <Card className="lg:col-span-4">
        <CardHeader>
          <CardTitle>Team</CardTitle>
          <CardDescription>For growing companies.</CardDescription>
          <CardAction>
            <Badge data-intent="brand">Most popular</Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-6">
          <ToggleGroup
            variant="outline"
            spacing={0}
            value={billing}
            onValueChange={(value) => value.length && setBilling(value as string[])}
            aria-label="Billing"
          >
            <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
            <ToggleGroupItem value="yearly">Yearly</ToggleGroupItem>
          </ToggleGroup>
          <p className="flex items-baseline gap-2">
            <span className="font-mono text-display-xs tabular-nums">${yearly ? 24 : 30}</span>
            <span className="text-paragraph-sm text-muted-foreground">per person, a month</span>
          </p>
          <ul className="flex flex-col gap-3">
            {includes.map((line) => (
              <li key={line} className="flex items-center gap-2 text-paragraph-sm">
                <CheckIcon className="size-4 text-content-brand" />
                {line}
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter>
          <Button className="w-full">Start free trial</Button>
        </CardFooter>
      </Card>

      <BookingCard />

      <Card className="lg:col-span-5">
        <CardHeader>
          <CardTitle>Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion defaultValue={["0"]}>
            {questions.map((item, i) => (
              <AccordionItem key={item.q} value={String(i)}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <Card className="justify-center lg:col-span-7">
        <CardContent className="flex flex-col items-start gap-6">
          <AvatarGroup>
            {[1, 2, 3, 4].map((n) => (
              <Avatar key={n}>
                <AvatarImage src={`/demo/mesh-${n}.svg`} alt="" />
                <AvatarFallback>W</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
          <div>
            <p className="text-heading-xs">News worth opening</p>
            <p className="mt-1 text-paragraph-sm text-muted-foreground">One short email a month. Leave any time.</p>
          </div>
          <div className="flex w-full gap-2">
            <InputGroup>
              <InputGroupAddon>
                <MailIcon />
              </InputGroupAddon>
              <InputGroupInput type="email" placeholder="you@example.com" aria-label="Email for news" />
            </InputGroup>
            <Button>Subscribe</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
