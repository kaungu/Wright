import type { Meta, StoryObj } from "@storybook/react-vite"

import { FancyButton } from "@/fancy-button/fancy-button"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../registry/base/card/card"
import { Input } from "../../../registry/base/input/input"
import { Label } from "../../../registry/base/label/label"
import { Grid, figmaUrl } from "./grid"

// Figma's Media=Image placeholder: the lucide image icon, centred.
const placeholder =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="#737373" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>'
  )

type Args = {
  size: "default" | "sm"
  media: boolean
  showHeader: boolean
  showDescription: boolean
  showAction: boolean
  showFooter: boolean
}

function Example({ size, media, showHeader, showDescription, showAction, showFooter }: Args) {
  return (
    <Card size={size} className="w-96">
      {media && (
        // An <img> first, as in a project: the card drops its top padding for it.
        <img src={placeholder} alt="" className="h-54 w-full bg-muted object-none" />
      )}
      {showHeader && (
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          {showDescription && <CardDescription>Enter your email below to login to your account</CardDescription>}
          {showAction && (
            <CardAction>
              <FancyButton variant="link">Sign up</FancyButton>
            </CardAction>
          )}
        </CardHeader>
      )}
      <CardContent>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <Label htmlFor={`email-${size}-${media}`}>Email</Label>
            <Input id={`email-${size}-${media}`} type="email" placeholder="m@example.com" />
          </div>
          <div className="flex flex-col gap-3">
            <Label htmlFor={`password-${size}-${media}`}>Password</Label>
            <Input id={`password-${size}-${media}`} type="password" />
          </div>
        </div>
      </CardContent>
      {showFooter && (
        <CardFooter>
          <FancyButton variant="outline">Cancel</FancyButton>
          <FancyButton>Login</FancyButton>
        </CardFooter>
      )}
    </Card>
  )
}

const meta = {
  title: "Components/Card",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2424:2409") },
    docs: {
      description: {
        component: `The Card from the Figma kit (Cards page: Card 2424:2409, Card.Header 2424:2219, Card.Title 2424:2190, Card.Description 2424:2191): shadcn's Card with Wright tokens. background-elevated with a border-opaque border and Shadow/XS, radius-xl, 24 spacing (16 at Small). The title is 3. Label/Medium (3. Label/Small at Small), the description 4. Paragraph/Small. Content and footer are free slots, as in Figma. Install with \`npx shadcn add kaungu/Wright/card\`. [Open in Figma](${figmaUrl("2424:2409")})`,
      },
    },
  },
  args: { size: "default", media: false, showHeader: true, showDescription: true, showAction: false, showFooter: true },
  argTypes: {
    size: { control: "inline-radio", options: ["default", "sm"], description: "Figma Size: Default or Small" },
    media: { control: "boolean", description: "Figma Media: Image (an image first, flush with the top)" },
    showHeader: { control: "boolean", description: "Figma Show header" },
    showDescription: { control: "boolean", description: "Card.Header Show description" },
    showAction: { control: "boolean", description: "Card.Header Show action (a link Button in the Card.Action slot)" },
    showFooter: { control: "boolean", description: "Figma Show footer" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** Size across, Media down, as on the Figma Cards page. */
export const Variants: Story = {
  render: (args) => (
    <Grid
      rowLabel="Media"
      rows={["None", "Image"] as const}
      columnLabel="Size"
      columns={["default", "sm"] as const}
      name={(v) => (v === "default" ? "Default" : v === "sm" ? "Small · sm" : v)}
      cell={(media, size) => <Example {...args} size={size} media={media === "Image"} />}
    />
  ),
}

/** The header with its action slot filled. */
export const WithAction: Story = { args: { showAction: true } }
