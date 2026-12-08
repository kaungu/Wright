import type { Meta, StoryObj } from "@storybook/react-vite"
import { CircleCheck, Info, OctagonAlert, Sparkles, TriangleAlert } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/alert/alert"

import { Grid, figmaUrl } from "./grid"

const variants = ["outline", "subtle"] as const
const intents = ["neutral", "brand", "success", "warning", "danger"] as const
const intentNames = { neutral: "Neutral", brand: "Brand", success: "Success", warning: "Warning", danger: "Danger" } as const
const icons = { none: null, info: <Info />, "circle-check": <CircleCheck />, "triangle-alert": <TriangleAlert />, "octagon-alert": <OctagonAlert />, sparkles: <Sparkles /> }

type PlaygroundArgs = {
  variant: (typeof variants)[number]
  intent: (typeof intents)[number]
  title: string
  description: string
  showDescription: boolean
  icon: keyof typeof icons
}

const meta = {
  title: "Components/Alert",
  component: Alert,
  parameters: {
    design: { type: "figma", url: figmaUrl("99:16") },
    docs: {
      description: {
        component: `The Alert from the Figma kit (Alerts page, set 99:16): a message that stays on the page. Two variants, outline and subtle, coloured by the Intent (\`data-intent\`). Install with \`npx shadcn add kaungu/Wright/alert\`. [Open in Figma](${figmaUrl("99:16")})\n\nUse the **Theme** switch in the toolbar to check light and dark.`,
      },
    },
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

/** Figma's properties as controls: Variant, Intent (a variable mode in Figma, `data-intent` in code), Title, Description, Show description and Icon. */
export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    variant: "outline",
    intent: "neutral",
    title: "Heads up!",
    description: "You can add components to your app using the CLI.",
    showDescription: true,
    icon: "info",
  },
  argTypes: {
    variant: { control: "inline-radio", options: variants },
    intent: { control: "select", options: intents },
    icon: { control: "select", options: Object.keys(icons) },
  },
  render: ({ variant, intent, title, description, showDescription, icon }) => (
    <div className="w-[480px]">
      <Alert variant={variant} data-intent={intent}>
        {icons[icon]}
        <AlertTitle>{title}</AlertTitle>
        {showDescription && <AlertDescription>{description}</AlertDescription>}
      </Alert>
    </div>
  ),
}

/** Every variant in every intent, like the Color frame on the Figma page. Switch the theme to see dark. */
export const Intents: Story = {
  render: () => (
    <Grid
      rowLabel="Intent"
      rows={intents}
      columnLabel="Variant"
      columns={variants}
      name={(value) => intentNames[value as keyof typeof intentNames] ?? value}
      cell={(intent, variant) => (
        <div className="w-[480px]">
          <Alert variant={variant} data-intent={intent}>
            <Info />
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
          </Alert>
        </div>
      )}
    />
  ),
}

/** Figma's booleans: with and without the icon and the description. */
export const Content: Story = {
  render: () => (
    <div className="flex w-[480px] flex-col gap-4">
      <Alert>
        <Info />
        <AlertTitle>Icon, title and description</AlertTitle>
        <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
      </Alert>
      <Alert>
        <Info />
        <AlertTitle>Icon and title only</AlertTitle>
      </Alert>
      <Alert>
        <AlertTitle>No icon</AlertTitle>
        <AlertDescription>The title and description move to the left edge.</AlertDescription>
      </Alert>
      <Alert>
        <Info />
        <AlertTitle>A long description wraps</AlertTitle>
        <AlertDescription>
          Title says what happened in a few words. The description says what to do next, and it can run over several
          lines without the icon moving: the icon stays beside the title.
        </AlertDescription>
      </Alert>
    </div>
  ),
}

/** Examples from the Figma Guidelines frame, with the intent that fits each. */
export const Examples: Story = {
  render: () => (
    <div className="flex w-[480px] flex-col gap-4">
      <Alert variant="subtle" data-intent="warning">
        <TriangleAlert />
        <AlertTitle>Your trial ends in 3 days</AlertTitle>
        <AlertDescription>Add a card to keep your projects online.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <OctagonAlert />
        <AlertTitle>Unable to process your payment</AlertTitle>
        <AlertDescription>Check your card details and try again.</AlertDescription>
      </Alert>
      <Alert variant="subtle" data-intent="success" role="status">
        <CircleCheck />
        <AlertTitle>Profile saved</AlertTitle>
      </Alert>
    </div>
  ),
}
