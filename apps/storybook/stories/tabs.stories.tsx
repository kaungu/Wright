import type { Meta, StoryObj } from "@storybook/react-vite"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../registry/base/tabs/tabs"
import { Grid, figmaUrl } from "./grid"

const variants = ["default", "line"] as const
const states = ["Default", "Hover", "Active", "Focus", "Disabled"] as const
const pseudo = {
  hover: '[data-force="hover"] [data-force-target]',
  focusVisible: '[data-force="focus"] [data-force-target]',
}

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  parameters: {
    design: { type: "figma", url: figmaUrl("140:97") },
    docs: {
      description: {
        component: `shadcn's Tabs (Base UI) in Wright's look (Tabs page, Tabs.List 140:97 and Tabs.Tab 140:49). **default** is the segmented list on background-tertiary with a raised active tab; **line** is a bare list with a bottom rule and an underline under the active tab. Install with \`npx shadcn add kaungu/Wright/tabs\`. [Open in Figma](${figmaUrl("140:97")})`,
      },
    },
  },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

/** A tab list with its panels. Pick the list's variant in the controls. */
export const Playground: Story = {
  args: { defaultValue: "account" },
  argTypes: { variant: { control: "inline-radio", options: variants } } as never,
  render: (args) => {
    const { variant = "default", ...rest } = args as typeof args & { variant?: (typeof variants)[number] }
    return (
      <Tabs {...rest} className="w-96">
        <TabsList variant={variant}>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
          <TabsTrigger value="billing" disabled>
            Billing
          </TabsTrigger>
        </TabsList>
        <TabsContent value="account">Make changes to your account here.</TabsContent>
        <TabsContent value="password">Change your password here.</TabsContent>
      </Tabs>
    )
  },
}

/** Each variant down the side; the first tab (Account) shows each state, next to an inactive or active Password tab. Hover and focus are forced with the pseudo-states addon. */
export const States: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Variant"
      rows={variants}
      columnLabel="State"
      columns={states}
      force={(state) => (state === "Hover" ? "hover" : state === "Focus" ? "focus" : undefined)}
      cell={(variant, state) => (
        <Tabs defaultValue={state === "Active" ? "tab" : "other"}>
          <TabsList variant={variant}>
            <TabsTrigger value="tab" disabled={state === "Disabled"} data-force-target>
              Account
            </TabsTrigger>
            <TabsTrigger value="other">Password</TabsTrigger>
          </TabsList>
        </Tabs>
      )}
    />
  ),
}
