import type { Meta, StoryObj } from "@storybook/react-vite"

import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "../../../registry/base/bubble/bubble"
import { figmaUrl, Grid } from "./grid"

const variants = ["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"] as const
type Args = { variant: (typeof variants)[number]; align: "start" | "end"; text: string; showReactions: boolean }

const text = "The retry finished and the invoices are in."

function Example({ variant, align, text, showReactions }: Args) {
  return (
    <Bubble variant={variant} align={align}>
      <BubbleContent>{text}</BubbleContent>
      {showReactions && (
        <BubbleReactions role="img" aria-label="Reactions: thumbs up, 2">
          👍 2
        </BubbleReactions>
      )}
    </Bubble>
  )
}

const meta = {
  title: "Components/Bubble",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2305:1724") },
    pseudo: {
      hover: ['[data-force="hover"] button'],
      focusVisible: ['[data-force="focus-visible"] button'],
    },
    docs: {
      description: {
        component: `The Bubble from the Figma kit (Bubbles page: Bubble 2305:1724, Bubble.Reactions 2708:2272, Bubble.Group 2708:2367): shadcn's Bubble in Wright's tokens. Use it in a chat between people and for what a person says to an agent. Install with \`npx shadcn add kaungu/Wright/bubble\`. [Open in Figma](${figmaUrl("2305:1724")})`,
      },
    },
  },
  args: { variant: "default", align: "start", text, showReactions: false },
  argTypes: {
    variant: { control: "select", options: variants, description: "Figma Variant" },
    align: { control: "inline-radio", options: ["start", "end"] },
    showReactions: { description: "Figma Show reactions" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: (args) => (
    <div className="flex w-96 flex-col pb-6">
      <Example {...args} />
    </div>
  ),
}

export const Variants: Story = {
  render: () => (
    <Grid
      rowLabel="Variant"
      rows={variants}
      columnLabel="Show reactions"
      columns={["off", "on"] as const}
      cell={(variant, reactions) => (
        <div className="flex w-96 flex-col pb-4">
          <Example variant={variant} align="start" text={text} showReactions={reactions === "on"} />
        </div>
      )}
    />
  ),
}

/** A bubble can be a button or a link: `render={<button />}` on BubbleContent. */
export const Interactive: Story = {
  render: () => (
    <Grid
      rowLabel="Variant"
      rows={variants}
      columnLabel="State"
      columns={["default", "hover", "focus-visible"] as const}
      force={(state) => (state === "default" ? undefined : state)}
      cell={(variant) => (
        <Bubble variant={variant} className="max-w-full">
          <BubbleContent render={<button type="button" />}>Show the invoices</BubbleContent>
        </Bubble>
      )}
    />
  ),
}

/** Messages in a row from the same person, 8 apart. */
export const Group: Story = {
  render: () => (
    <div className="flex w-96 flex-col gap-6">
      <BubbleGroup>
        <Bubble variant="muted">
          <BubbleContent>Did the export finish?</BubbleContent>
        </Bubble>
        <Bubble variant="muted">
          <BubbleContent>Finance needs the invoices before noon.</BubbleContent>
        </Bubble>
      </BubbleGroup>
      <BubbleGroup>
        <Bubble align="end">
          <BubbleContent>{text}</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>I sent them the link.</BubbleContent>
        </Bubble>
      </BubbleGroup>
    </div>
  ),
}
