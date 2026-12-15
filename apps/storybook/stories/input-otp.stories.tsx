import type { Meta, StoryObj } from "@storybook/react-vite"
import { REGEXP_ONLY_DIGITS } from "input-otp"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "../../../registry/base/input-otp/input-otp"
import { figmaUrl } from "./grid"

const patterns = {
  "6 digits": [6],
  "3 + 3": [3, 3],
  "2 + 2 + 2": [2, 2, 2],
  "4 digits": [4],
} as const
type Pattern = keyof typeof patterns
type State = "default" | "active" | "disabled" | "invalid"

function Example({
  pattern,
  state,
  value,
}: {
  pattern: Pattern
  state: State
  value?: string
}) {
  const groups = patterns[pattern]
  const length = groups.reduce((a, b) => a + b, 0)
  let start = 0
  return (
    <InputOTP
      maxLength={length}
      pattern={REGEXP_ONLY_DIGITS}
      defaultValue={value ?? "123456".slice(0, length)}
      disabled={state === "disabled"}
      autoFocus={state === "active"}
    >
      {groups.map((size, g) => {
        const first = start
        start += size
        return [
          g > 0 && <InputOTPSeparator key={`s${g}`} />,
          <InputOTPGroup key={`g${g}`}>
            {Array.from({ length: size }, (_, i) => (
              <InputOTPSlot
                key={first + i}
                index={first + i}
                aria-invalid={state === "invalid" || undefined}
              />
            ))}
          </InputOTPGroup>,
        ]
      })}
    </InputOTP>
  )
}

const meta = {
  title: "Components/Input OTP",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2504:3246") },
    docs: {
      description: {
        component: `shadcn's Input OTP (input-otp) in Wright's look (Input OTP page, InputOTP 2504:3246): 36 square slots that share borders, background-primary with the Skeuo inset, radius-lg on the outer corners, Paragraph/Small characters, the Wright focus ring on the active slot and the negative ring when invalid. Groups sit 8 apart with a minus separator. Install with \`npx shadcn add kaungu/Wright/input-otp\`. [Open in Figma](${figmaUrl("2504:3246")})`,
      },
    },
  },
  args: { pattern: "6 digits", state: "default" },
  argTypes: {
    pattern: { control: "select", options: Object.keys(patterns), description: "Figma Pattern" },
    state: { control: "inline-radio", options: ["default", "active", "disabled", "invalid"], description: "Figma State" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Type into it: digits only, as in shadcn's pattern example. */
export const Playground: Story = { args: { value: "" } }

/** Figma's grid: Pattern down the side, State across. Active focuses the last row's input. */
export const States: Story = {
  render: () => (
    <table className="border-separate border-spacing-x-6 border-spacing-y-4">
      <thead>
        <tr>
          <th className="text-left text-label-xs text-muted-foreground">Pattern</th>
          {(["default", "disabled", "invalid"] as const).map((s) => (
            <th key={s} className="text-left text-label-sm-strong text-foreground">{s}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {(Object.keys(patterns) as Pattern[]).map((p) => (
          <tr key={p}>
            <th className="pr-2 text-left text-label-sm-strong text-foreground">{p}</th>
            {(["default", "disabled", "invalid"] as const).map((s) => (
              <td key={s}>
                <Example pattern={p} state={s} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
}

/** Figma State: active. The slot after the last character gets the focus ring and the caret. */
export const Active: Story = { args: { state: "active", value: "12" } }

/** Light and dark side by side. */
export const LightAndDark: Story = {
  render: () => (
    <div className="flex gap-6">
      {(["light", "dark"] as const).map((mode) => (
        <div key={mode} className={`${mode} rounded-xl bg-background p-6`}>
          <Example pattern="3 + 3" state="default" />
        </div>
      ))}
    </div>
  ),
}
