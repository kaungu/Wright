import type { Meta, StoryObj } from "@storybook/react-vite"

import { DatePicker, DateRangePicker } from "@/date-picker/date-picker"
import { figmaUrl } from "./grid"

const day = new Date(2026, 11, 15)
const range = { from: new Date(2026, 11, 18), to: new Date(2027, 0, 7) }

type Type = "Single" | "Range"
type State = "empty" | "filled" | "open"

function Example({ type, state }: { type: Type; state: State }) {
  const open = state === "open" ? true : undefined
  if (type === "Range")
    return <DateRangePicker defaultValue={state === "empty" ? undefined : range} open={open} />
  return <DatePicker defaultValue={state === "empty" ? undefined : day} open={open} />
}

const meta = {
  title: "Components/Date Picker",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2507:7970") },
    layout: "padded",
    docs: {
      description: {
        component: `The Date Picker from the Figma kit (Date pickers page, DatePicker 2507:7970, Type Single | Range × State empty | filled | open): shadcn's date-picker examples packaged as an item. The field has the Select trigger's outline look (Paragraph/Small, content-secondary placeholder, the focus ring while open), and the popup is the Wright Popover with no padding around the Calendar. Single is 212 wide with a chevron; Range is 240 with a calendar icon and two months. Install with \`npx shadcn add kaungu/Wright/date-picker\`. [Open in Figma](${figmaUrl("2507:7970")})`,
      },
    },
  },
  args: { type: "Single", state: "empty" },
  argTypes: {
    type: { control: "inline-radio", options: ["Single", "Range"], description: "Figma Type" },
    state: { control: "inline-radio", options: ["empty", "filled", "open"], description: "Figma State" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Click the field and pick a date. */
export const Playground: Story = {}

/** Figma's empty and filled States for both Types. */
export const States: Story = {
  render: () => (
    <table className="border-separate border-spacing-x-6 border-spacing-y-4">
      <thead>
        <tr>
          <th className="text-left text-label-xs text-muted-foreground">Type</th>
          {(["empty", "filled"] as const).map((s) => (
            <th key={s} className="text-left text-label-sm-strong text-foreground">{s}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {(["Single", "Range"] as const).map((t) => (
          <tr key={t}>
            <th className="pr-2 text-left text-label-sm-strong text-foreground">{t}</th>
            {(["empty", "filled"] as const).map((s) => (
              <td key={s}>
                <Example type={t} state={s} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
}

/** Figma State open, Type Single. */
export const OpenSingle: Story = { args: { type: "Single", state: "open" } }

/** Figma State open, Type Range: two months. */
export const OpenRange: Story = { args: { type: "Range", state: "open" } }
