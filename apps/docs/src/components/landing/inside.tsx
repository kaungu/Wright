import { CheckIcon, InboxIcon, XIcon } from "lucide-react"

import { Badge, BadgeDot } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

function Cell({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <li className="flex flex-col bg-background">
      <div className="flex h-56 items-center justify-center overflow-hidden bg-background-secondary px-6">{children}</div>
      <div className="flex flex-col gap-1 border-t border-border px-6 pt-6 pb-8">
        <h3 className="text-label-md">{title}</h3>
        <p className="text-paragraph-sm text-pretty text-muted-foreground">{text}</p>
      </div>
    </li>
  )
}

function MiniCard({ id }: { id: string }) {
  return (
    <Card size="sm" className="w-48 shrink-0">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Label htmlFor={`${id}-email`}>Email</Label>
          <Switch id={`${id}-email`} theme="brand" defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor={`${id}-text`}>Text message</Label>
          <Switch id={`${id}-text`} theme="brand" />
        </div>
      </CardContent>
    </Card>
  )
}

/** What every component gets, each shown with the real thing. */
export function Inside() {
  return (
    <ul className="grid gap-px border-t border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      <Cell title="Light and dark" text="Both are designed in Figma, with the same colour names in code.">
        {/* A picture of one card, half in each mode, so it takes no focus. */}
        <div inert className="-mx-6 grid h-full w-[calc(100%+3rem)] grid-cols-2">
          <div className="light flex items-center justify-end overflow-hidden bg-background-secondary text-foreground">
            <div className="-mr-24">
              <MiniCard id="light" />
            </div>
          </div>
          <div className="dark flex items-center overflow-hidden bg-background text-foreground">
            <div className="-ml-24">
              <MiniCard id="dark" />
            </div>
          </div>
        </div>
      </Cell>
      <Cell title="Six brand colours" text="Set one attribute and every button, link and focus ring follows.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {["blue", "red", "orange", "yellow", "green", "purple"].map((colour) => (
            <div key={colour} data-brand={colour}>
              <Button variant="brand" className="w-full capitalize">
                {colour}
              </Button>
            </div>
          ))}
        </div>
      </Cell>
      <Cell title="Colours that mean something" text="Say what a status is, and Wright picks the colour for it.">
        <div className="flex max-w-72 flex-wrap justify-center gap-3">
          <Badge data-intent="success"><CheckIcon />Paid</Badge>
          <Badge data-intent="warning"><BadgeDot />Pending</Badge>
          <Badge data-intent="danger"><XIcon />Overdue</Badge>
          <Badge data-intent="brand" variant="solid">New</Badge>
          <Badge data-intent="success" variant="outline">Live now</Badge>
          <Badge>Draft</Badge>
        </div>
      </Cell>
      <Cell title="Works from the keyboard" text="Focus, arrow keys and screen readers are handled by Base UI.">
        <div className="flex flex-col items-center gap-6">
          <Button variant="outline" tabIndex={-1} className="border-ring ring-3 ring-border-focus-ring">
            <InboxIcon />
            Open inbox
          </Button>
          <KbdGroup>
            <Kbd>Tab</Kbd>
            <Kbd>Enter</Kbd>
            <Kbd>Esc</Kbd>
          </KbdGroup>
        </div>
      </Cell>
      <Cell title="Every state is drawn" text="Hover, focus, loading and error are designed, not left to chance.">
        <div className="flex w-full max-w-60 flex-col gap-3">
          <div className="grid gap-2">
            <Label htmlFor="inside-email">Work email</Label>
            <Input id="inside-email" defaultValue="amani@" aria-invalid="true" aria-describedby="inside-error" />
            <p id="inside-error" className="text-paragraph-xs text-destructive">Add the part after the @.</p>
          </div>
        </div>
      </Cell>
      <Cell title="Checked on every change" text="Each story is compared in light and dark before a change can ship.">
        <div className="flex w-full max-w-60 flex-col gap-3 text-paragraph-sm">
          {["Lint and types", "Tokens match Figma", "Visual tests, light", "Visual tests, dark"].map((check) => (
            <span key={check} className="flex items-center gap-2">
              <span className="flex size-4 items-center justify-center rounded-full bg-background-positive text-content-on-color">
                <CheckIcon className="size-3" />
              </span>
              {check}
            </span>
          ))}
        </div>
      </Cell>
    </ul>
  )
}
