import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import type { DateRange } from "react-day-picker"

import { Calendar } from "../../../registry/base/calendar/calendar"
import { figmaUrl } from "./grid"

// Figma draws December 2026 with the 15th as today and as the selected day.
const month = new Date(2026, 11, 1)
const today = new Date(2026, 11, 15)
const range: DateRange = { from: new Date(2026, 11, 18), to: new Date(2027, 0, 7) }

type Type = "Single" | "Range" | "Dropdown"

function Example({ type, showBorder }: { type: Type; showBorder: boolean }) {
  const [selected, setSelected] = useState<Date | undefined>(today)
  const [selectedRange, setSelectedRange] = useState<DateRange | undefined>(range)
  const border = showBorder ? "rounded-lg border border-border" : undefined
  if (type === "Range")
    return (
      <Calendar
        mode="range"
        defaultMonth={month}
        today={today}
        selected={selectedRange}
        onSelect={setSelectedRange}
        numberOfMonths={2}
        className={border}
      />
    )
  return (
    <Calendar
      mode="single"
      defaultMonth={month}
      today={today}
      selected={selected}
      onSelect={setSelected}
      captionLayout={type === "Dropdown" ? "dropdown" : "label"}
      startMonth={new Date(2020, 0)}
      endMonth={new Date(2030, 11)}
      className={border}
    />
  )
}

const meta = {
  title: "Components/Calendar",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2506:4240") },
    docs: {
      description: {
        component: `shadcn's Calendar (react-day-picker) in Wright's look (Calendars page, Calendar 2506:4240): 32 cells with radius-md, a Label/Small caption with 32 ghost nav buttons, Paragraph/X Small weekdays, Paragraph/Small days, background-tertiary for today and the range band, inverse-primary for the selected day and the range ends. The range band stays square at week edges (Ryan, 15 Dec). Show border is the docs example's \`className="rounded-lg border"\`. Install with \`npx shadcn add kaungu/Wright/calendar\`. [Open in Figma](${figmaUrl("2506:4240")})`,
      },
    },
  },
  args: { type: "Single", showBorder: true },
  argTypes: {
    type: { control: "inline-radio", options: ["Single", "Range", "Dropdown"], description: "Figma Type" },
    showBorder: { control: "boolean", description: "Figma Show border" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** Figma Type Range: two months, Dec 18 to Jan 7. */
export const Range: Story = { args: { type: "Range" } }

/** Figma Type Dropdown: month and year selects in the caption. */
export const Dropdown: Story = { args: { type: "Dropdown" } }

/** Disabled days (weekends) and outside days, as in Figma's Day states. */
export const DisabledDays: Story = {
  render: () => (
    <Calendar
      mode="single"
      defaultMonth={month}
      today={today}
      disabled={{ dayOfWeek: [0, 6] }}
      className="rounded-lg border border-border"
    />
  ),
}

/** Light and dark side by side. */
export const LightAndDark: Story = {
  render: () => (
    <div className="flex gap-6">
      {(["light", "dark"] as const).map((mode) => (
        <div key={mode} className={`${mode} rounded-xl bg-background p-6`}>
          <Example type="Single" showBorder />
        </div>
      ))}
    </div>
  ),
}
