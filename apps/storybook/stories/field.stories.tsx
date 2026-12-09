import type { Meta, StoryObj } from "@storybook/react-vite"

import { Checkbox } from "../../../registry/base/checkbox/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "../../../registry/base/field/field"
import { Input } from "../../../registry/base/input/input"
import { Textarea } from "../../../registry/base/textarea/textarea"
import { Grid, figmaUrl } from "./grid"

const states = ["Default", "Invalid", "Disabled"] as const

function Example({ state }: { state: (typeof states)[number] }) {
  const invalid = state === "Invalid"
  const disabled = state === "Disabled"
  return (
    <Field className="w-80" data-invalid={invalid || undefined} data-disabled={disabled || undefined}>
      <FieldLabel htmlFor={`email-${state}`}>Email</FieldLabel>
      <Input id={`email-${state}`} placeholder="Email" aria-invalid={invalid || undefined} disabled={disabled} />
      {invalid ? <FieldError>Enter a valid email address.</FieldError> : <FieldDescription>We’ll never share your email.</FieldDescription>}
    </Field>
  )
}

const meta = {
  title: "Components/Field",
  component: Field,
  parameters: {
    design: { type: "figma", url: figmaUrl("115:68") },
    docs: {
      description: {
        component: `shadcn's Field with Wright text styles (Inputs page, set 115:68): label, control and description or error stacked 8px apart. An invalid field turns the label and error content-negative; a disabled one dims to 50%. Install with \`npx shadcn add kaungu/Wright/field\`. [Open in Figma](${figmaUrl("115:68")})`,
      },
    },
  },
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: StoryObj<{ state: (typeof states)[number] }> = {
  args: { state: "Default" },
  argTypes: { state: { control: "inline-radio", options: states } },
  render: (args) => <Example {...args} />,
}

/** Default, Invalid and Disabled, as on the Figma page. */
export const States: Story = {
  render: () => <Grid rowLabel="" rows={["Field"] as const} columnLabel="State" columns={states} cell={(_, state) => <Example state={state} />} />,
}

/** A field set with a legend, a textarea, a separator and a horizontal checkbox field. */
export const Form: Story = {
  render: () => (
    <FieldSet className="w-96">
      <FieldLegend>Profile</FieldLegend>
      <FieldDescription>This appears on your public page.</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="form-name">Name</FieldLabel>
          <Input id="form-name" placeholder="Ryan" />
        </Field>
        <Field>
          <FieldLabel htmlFor="form-bio">Bio</FieldLabel>
          <Textarea id="form-bio" placeholder="Tell us a little about yourself" />
          <FieldDescription>Up to 280 characters.</FieldDescription>
        </Field>
        <FieldSeparator />
        <Field orientation="horizontal">
          <Checkbox id="form-news" defaultChecked />
          <FieldContent>
            <FieldLabel htmlFor="form-news">Product news</FieldLabel>
            <FieldDescription>One email a month, no more.</FieldDescription>
          </FieldContent>
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
}
