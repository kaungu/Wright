import type { Meta, StoryObj } from "@storybook/react-vite"
import type { ReactNode } from "react"

import { FancyButton } from "@/fancy-button/fancy-button"

import { Kbd, KbdGroup } from "../../../registry/base/kbd/kbd"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../../registry/base/tooltip/tooltip"
import { Grid, figmaUrl } from "./grid"

const examples = {
  "One key": <Kbd>K</Kbd>,
  Symbol: <Kbd>⌘</Kbd>,
  Word: <Kbd>Enter</Kbd>,
  Combo: (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
  "Long combo": (
    <KbdGroup>
      <Kbd>Ctrl</Kbd>
      <Kbd>⇧</Kbd>
      <Kbd>P</Kbd>
    </KbdGroup>
  ),
} satisfies Record<string, ReactNode>
type Example = keyof typeof examples

const meta = {
  title: "Components/Kbd",
  component: Kbd,
  parameters: {
    design: { type: "figma", url: figmaUrl("2164:1619") },
    docs: {
      description: {
        component: `The Kbd and Kbd.Group from the Figma kit (Kbd page, Kbd set 2164:1619, Kbd.Group 2167:1451): shadcn's Base UI Kbd with Wright's text style. Keys use Host Grotesk 3. Label/X Small. Inside a tooltip a key switches to the tooltip colours on its own (Figma's Context: tooltip). Install with \`npx shadcn add kaungu/Wright/kbd\`. [Open Kbd in Figma](${figmaUrl("2164:1619")}) · [Open Kbd.Group in Figma](${figmaUrl("2167:1451")})`,
      },
    },
  },
  args: { children: "K" },
  argTypes: { children: { control: "text", description: "The key" } },
} satisfies Meta<typeof Kbd>

export default meta
type Story = StoryObj<typeof meta>

/** One key. Type any key in Controls. */
export const Playground: Story = {}

/** Single keys, symbols, words and combos, on the page (Context: default) and in a tooltip (Context: tooltip). */
export const Contexts: Story = {
  render: () => (
    <Grid
      rowLabel="Context"
      rows={["default", "tooltip"] as const}
      columnLabel="Keys"
      columns={Object.keys(examples) as Example[]}
      cell={(context, example) =>
        context === "default" ? (
          <div className="flex h-24 items-center">{examples[example]}</div>
        ) : (
          <div className="flex h-24 w-40 items-end justify-center">
            <TooltipProvider>
              <Tooltip open>
                <TooltipTrigger render={<FancyButton variant="ghost" size="xs" />}>Trigger</TooltipTrigger>
                <TooltipContent>Action {examples[example]}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        )
      }
    />
  ),
}

/** Keys in running text. */
export const InText: Story = {
  render: () => (
    <p className="text-paragraph-sm text-muted-foreground">
      Press{" "}
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>{" "}
      to search, or <Kbd>Esc</Kbd> to close.
    </p>
  ),
}
