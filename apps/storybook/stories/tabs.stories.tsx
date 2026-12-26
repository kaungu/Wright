import type { ComponentProps, ComponentType } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  BellIcon,
  CarIcon,
  ClockIcon,
  CoffeeIcon,
  FlagIcon,
  HeartIcon,
  LightbulbIcon,
  PawPrintIcon,
  SmileIcon,
  UserIcon,
  VolleyballIcon,
} from "lucide-react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../registry/base/tabs/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../../registry/base/tooltip/tooltip"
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
        component: `shadcn's Tabs (Base UI) in Wright's look (Tabs page, Tabs.List 140:97 and Tabs.Tab 140:49). **default** is the segmented list on background-tertiary with a raised active tab; **line** is a bare list with a bottom rule and an underline under the active tab. A tab holds a label or, for a row of up to nine familiar icons, an icon only. Install with \`npx shadcn add kaungu/Wright/tabs\`. [Open in Figma](${figmaUrl("140:97")})`,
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

/** An icon-only tab: its name is in the tooltip, and in aria-label for screen readers. */
function IconTab({
  icon: Icon,
  label,
  ...props
}: ComponentProps<typeof TabsTrigger> & { icon: ComponentType; label: string }) {
  return (
    <Tooltip>
      <TooltipTrigger render={<TabsTrigger aria-label={label} {...props} />}>
        <Icon />
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

/** Content = Icon in Figma: 34 wide with the same padding. Hover a tab, or move with the arrow keys, for its name. */
export const IconOnly: Story = {
  render: () => (
    <TooltipProvider>
      <div className="flex items-start gap-10">
        {variants.map((variant) => (
          <Tabs key={variant} defaultValue="profile" className="w-56">
            <TabsList variant={variant} aria-label="Settings">
              <IconTab value="profile" label="Profile" icon={UserIcon} />
              <IconTab value="alerts" label="Alerts" icon={BellIcon} />
              <IconTab value="saved" label="Saved" icon={HeartIcon} disabled />
            </TabsList>
            <TabsContent value="profile">Your name and photo.</TabsContent>
            <TabsContent value="alerts">What we tell you about.</TabsContent>
          </Tabs>
        ))}
      </div>
    </TooltipProvider>
  ),
}

/** The States grid again, with icon-only tabs. */
export const IconOnlyStates: Story = {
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
          <TabsList variant={variant} aria-label="Settings">
            <TabsTrigger value="tab" aria-label="Profile" disabled={state === "Disabled"} data-force-target>
              <UserIcon />
            </TabsTrigger>
            <TabsTrigger value="other" aria-label="Alerts">
              <BellIcon />
            </TabsTrigger>
          </TabsList>
        </Tabs>
      )}
    />
  ),
}

const nine = [
  ["Recent", ClockIcon],
  ["People", SmileIcon],
  ["Animals", PawPrintIcon],
  ["Food", CoffeeIcon],
  ["Activity", VolleyballIcon],
  ["Travel", CarIcon],
  ["Objects", LightbulbIcon],
  ["Symbols", HeartIcon],
  ["Flags", FlagIcon],
] as const

/** Nine tabs, the most a row takes, sharing 288. This is the Emoji Picker's category row. */
export const IconOnlyFill: Story = {
  render: () => (
    <TooltipProvider>
      <div className="flex w-72 flex-col gap-6">
        {variants.map((variant) => (
          <Tabs key={variant} defaultValue="People">
            <TabsList
              variant={variant}
              aria-label="Categories"
              className="w-full data-[variant=line]:gap-0 data-[variant=line]:px-0"
            >
              {nine.map(([label, icon]) => (
                <IconTab key={label} value={label} label={label} icon={icon} className="min-w-0 px-0" />
              ))}
            </TabsList>
          </Tabs>
        ))}
      </div>
    </TooltipProvider>
  ),
}
