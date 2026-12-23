"use client"

import { useState } from "react"
import { ArrowUpIcon, CheckIcon, FileTextIcon, ImageIcon, PaperclipIcon, SearchIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Command, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"

const models = [
  { label: "Balanced", value: "balanced" },
  { label: "Fast", value: "fast" },
  { label: "Careful", value: "careful" },
]
const ideas = ["Summarise this week", "Find late invoices", "Draft a reply"]
const steps = [
  { label: "Read 128 invoices", done: true },
  { label: "Matched payments to customers", done: true },
  { label: "Writing the summary", done: false },
]

export function AiScene() {
  const [text, setText] = useState("")

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="lg:col-span-7">
        <CardContent className="flex flex-1 flex-col gap-6">
          <div className="flex justify-end gap-3">
            <p className="max-w-80 rounded-xl bg-muted px-4 py-3">Which customers are late, and by how much?</p>
            <Avatar size="sm">
              <AvatarImage src="/demo/mesh-1.svg" alt="" />
              <AvatarFallback>AW</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex flex-col gap-3">
            {steps.map((step) => (
              <div key={step.label} className="flex items-center gap-2 text-muted-foreground">
                {step.done ? <CheckIcon className="size-4 text-content-positive" /> : <Spinner className="size-4" />}
                <span className={step.done ? undefined : "text-foreground"}>{step.label}</span>
              </div>
            ))}
          </div>
          <p>
            Three customers are late. Lakeside Clinic owes the most, <span className="font-mono text-label-sm">$960.00</span>,
            and is 12 days over.
          </p>
          <div className="mt-auto flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              {ideas.map((idea) => (
                <Button key={idea} variant="outline" size="xs" shape="pill" onClick={() => setText(idea)}>
                  {idea}
                </Button>
              ))}
            </div>
            <InputGroup>
              <InputGroupTextarea
                placeholder="Ask about your business"
                aria-label="Message"
                value={text}
                onChange={(event) => setText(event.target.value)}
              />
              <InputGroupAddon align="block-end">
                <InputGroupButton size="icon-xs" aria-label="Attach a file">
                  <PaperclipIcon />
                </InputGroupButton>
                <InputGroupButton size="icon-xs" variant="default" aria-label="Send" className="ml-auto" disabled={!text}>
                  <ArrowUpIcon />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:col-span-5">
        <Card>
          <CardHeader>
            <CardTitle>Assistant</CardTitle>
            <CardDescription>Choose how it works for your team.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4">
              <Label>Model</Label>
              <Select items={models} defaultValue="balanced">
                <SelectTrigger className="w-36" aria-label="Model">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {models.map((m) => (
                    <SelectItem key={m.value} value={m.value}>
                      {m.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="scene-web">Search the web</Label>
              <Switch id="scene-web" theme="brand" defaultChecked />
            </div>
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="scene-ask">Ask before it sends anything</Label>
              <Switch id="scene-ask" theme="brand" defaultChecked />
            </div>
            <Progress value={64}>
              <ProgressLabel>Messages this month</ProgressLabel>
              <ProgressValue />
            </Progress>
          </CardContent>
        </Card>

        <Command className="h-auto rounded-xl border border-border shadow-xs">
          <CommandInput placeholder="Search or run a command" />
          <CommandList>
            <CommandGroup heading="Create">
              <CommandItem>
                <FileTextIcon />
                New report
                <CommandShortcut>⌘N</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <ImageIcon />
                New image
                <Badge size="xs" data-intent="brand">Beta</Badge>
              </CommandItem>
              <CommandItem>
                <SearchIcon />
                Search every file
                <CommandShortcut>⌘F</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
    </div>
  )
}
