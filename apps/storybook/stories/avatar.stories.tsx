import type { Meta, StoryObj } from "@storybook/react-vite"
import { UserIcon } from "lucide-react"

import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/avatar/avatar"

import { Grid, figmaUrl } from "./grid"

const sizes = ["xs", "sm", "md", "lg"] as const
const types = ["initials", "icon", "image"] as const
const intents = ["neutral", "brand", "success", "warning", "danger"] as const
const sizeNames = { xs: "xs · 28", sm: "sm · 36", md: "md · 48", lg: "lg · 56" } as const
// A neutral picture, so the story needs no network.
const photo =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#93c5fd"/><stop offset="1" stop-color="#c4b5fd"/></linearGradient></defs><rect width="40" height="40" fill="url(#g)"/><circle cx="20" cy="16" r="7" fill="#fff" fill-opacity=".8"/><path d="M6 40c2-9 8-13 14-13s12 4 14 13z" fill="#fff" fill-opacity=".8"/></svg>'
  )

function Example({ size, type }: { size: (typeof sizes)[number]; type: (typeof types)[number] }) {
  return (
    <Avatar size={size}>
      {type === "image" && <AvatarImage src={photo} alt="" />}
      <AvatarFallback>{type === "icon" ? <UserIcon /> : "CN"}</AvatarFallback>
    </Avatar>
  )
}

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  parameters: {
    design: { type: "figma", url: figmaUrl("102:41") },
    docs: {
      description: {
        component: `The Avatar from the Figma kit (Avatars page, set 102:41): an image, initials or an icon in a circle, at 28, 36, 48 or 56. AvatarBadge is the status dot (its colour comes from \`data-intent\`), and AvatarGroup overlaps avatars with a count chip. Install with \`npx shadcn add kaungu/Wright/avatar\`. [Open in Figma](${figmaUrl("102:41")})`,
      },
    },
  },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

type PlaygroundArgs = { size: (typeof sizes)[number]; type: (typeof types)[number]; initials: string; badge: boolean; intent: (typeof intents)[number] }

/** Figma's properties as controls: Size, Type, Initials and Badge (its colour is the Intent). */
export const Playground: StoryObj<PlaygroundArgs> = {
  args: { size: "sm", type: "initials", initials: "CN", badge: false, intent: "success" },
  argTypes: {
    size: { control: "inline-radio", options: sizes },
    type: { control: "inline-radio", options: types },
    intent: { control: "select", options: intents },
  },
  render: ({ size, type, initials, badge, intent }) => (
    <Avatar size={size}>
      {type === "image" && <AvatarImage src={photo} alt="" />}
      <AvatarFallback>{type === "icon" ? <UserIcon /> : initials}</AvatarFallback>
      {badge && <AvatarBadge data-intent={intent} />}
    </Avatar>
  ),
}

/** Every size and type, like the Figma grid. (Figma's mesh type is artwork, not part of the component.) */
export const Sizes: Story = {
  render: () => (
    <Grid
      rowLabel="Size"
      rows={sizes}
      columnLabel="Type"
      columns={types}
      name={(value) => sizeNames[value as keyof typeof sizeNames] ?? value}
      cell={(size, type) => <Example size={size} type={type} />}
    />
  ),
}

/** The status badge in every Intent, at every size. */
export const Badge: Story = {
  render: () => (
    <Grid
      rowLabel="Intent"
      rows={intents}
      columnLabel="Size"
      columns={sizes}
      name={(value) => sizeNames[value as keyof typeof sizeNames] ?? value[0].toUpperCase() + value.slice(1)}
      cell={(intent, size) => (
        <Avatar size={size}>
          <AvatarFallback>CN</AvatarFallback>
          <AvatarBadge data-intent={intent} />
        </Avatar>
      )}
    />
  ),
}

/** Avatar group: avatars overlap by 8 with a 2px ring, and the count chip matches their size. */
export const Group: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      {sizes.map((size) => (
        <AvatarGroup key={size}>
          <Avatar size={size}>
            <AvatarImage src={photo} alt="" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarFallback>ER</AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarFallback>ML</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+3</AvatarGroupCount>
        </AvatarGroup>
      ))}
    </div>
  ),
}
