"use client"

import { useState } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToolLogo } from "~/components/landing/tool-logos"
import type { SetupPrompt } from "~/lib/site"

const steps = [
  { title: "Open your project", text: "In whichever AI tool you use." },
  { title: "Paste the prompt", text: "It adds the theme, the fonts, a first button and Wright's rules." },
  { title: "Ask for what you need", text: "“Build a settings page with a profile form and a save button.”" },
]

function shortName(tool: string) {
  return tool.replace(/ \(.*\)/, "").replace("GitHub ", "").replace("Any other AI tool", "Other")
}

/** The README's setup prompt for each AI tool, ready to copy. */
export function AiSetup({ prompts }: { prompts: SetupPrompt[] }) {
  const [tool, setTool] = useState(prompts[0].tool)
  const [copied, setCopied] = useState(false)
  const current = prompts.find((p) => p.tool === tool) ?? prompts[0]

  return (
    <Card className="grid gap-0 py-0 lg:grid-cols-[22rem_minmax(0,1fr)]">
      <div className="flex flex-col justify-between gap-10 border-border p-6 max-lg:border-b sm:p-10 lg:border-r">
        <ol className="flex flex-col gap-8">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="font-mono text-label-sm text-content-brand tabular-nums">{i + 1}</span>
              <span className="flex flex-col gap-1">
                <span className="text-label-sm">{step.title}</span>
                <span className="text-paragraph-sm text-muted-foreground">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>
        <Button
          size="md"
          onClick={async () => {
            await navigator.clipboard.writeText(current.prompt)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
          }}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? "Copied" : "Copy the prompt"}
        </Button>
      </div>

      <Tabs value={tool} onValueChange={(v) => setTool(String(v))} className="min-w-0 gap-0">
        <div className="scrollbar-thin overflow-x-auto border-b border-border">
          <TabsList variant="line" className="h-12 px-4 shadow-none!" aria-label="AI tool">
            {prompts.map((p) => (
              <TabsTrigger key={p.tool} value={p.tool} className="group/tool px-3">
                {/* Grey until its tab is open. */}
                <ToolLogo tool={p.tool} className="opacity-60 grayscale transition-[filter,opacity] duration-base group-data-active/tool:opacity-100 group-data-active/tool:grayscale-0" />
                {shortName(p.tool)}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {prompts.map((p) => (
          <TabsContent key={p.tool} value={p.tool} className="relative bg-background-secondary">
            {/* Focusable so the text can be scrolled from the keyboard. */}
            <div
              role="region"
              aria-label={`Setup prompt for ${p.tool}`}
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
              className="scrollbar-thin h-96 overflow-y-auto p-6 font-mono text-paragraph-xs whitespace-pre-wrap text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-border-focus-ring focus-visible:ring-inset"
            >
              {p.prompt}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </Card>
  )
}
