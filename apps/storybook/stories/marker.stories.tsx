import type { Meta, StoryObj } from "@storybook/react-vite"
import { LoaderCircleIcon, SearchIcon, UserPlusIcon } from "lucide-react"

import { Marker, MarkerContent, MarkerIcon } from "../../../registry/base/marker/marker"
import { figmaUrl, Grid } from "./grid"

const variants = ["default", "separator", "border"] as const
type Args = { variant: (typeof variants)[number]; text: string; showIcon: boolean }

function Example({ variant, text, showIcon }: Args) {
  return (
    <Marker variant={variant}>
      {showIcon && (
        <MarkerIcon>
          <UserPlusIcon />
        </MarkerIcon>
      )}
      <MarkerContent>{text}</MarkerContent>
    </Marker>
  )
}

const meta = {
  title: "Components/Marker",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2305:1748") },
    pseudo: {
      hover: ['[data-force="hover"] [data-slot="marker"]'],
      focusVisible: ['[data-force="focus-visible"] [data-slot="marker"]'],
    },
    docs: {
      description: {
        component: `The Marker from the Figma kit (Markers page, Marker 2305:1748): shadcn's Marker in Wright's tokens. A small line in a thread for a date, a status or an event. Install with \`npx shadcn add kaungu/Wright/marker\`. [Open in Figma](${figmaUrl("2305:1748")})`,
      },
    },
  },
  args: { variant: "default", text: "Maya joined the conversation", showIcon: true },
  argTypes: {
    variant: { control: "inline-radio", options: variants, description: "Figma Variant" },
    text: { description: "Figma Text" },
    showIcon: { description: "Figma Show icon" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Variants: Story = {
  render: () => (
    <Grid
      rowLabel="Variant"
      rows={variants}
      columnLabel="Show icon"
      columns={["on", "off"] as const}
      cell={(variant, icon) => (
        <div className="w-80">
          <Example
            variant={variant}
            showIcon={icon === "on"}
            text={variant === "separator" ? "Today" : "Maya joined the conversation"}
          />
        </div>
      )}
    />
  ),
}

/** As a link or a button, and with a running status. */
export const Interactive: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Grid
        rowLabel="Render"
        rows={["link", "button"] as const}
        columnLabel="State"
        columns={["default", "hover", "focus-visible"] as const}
        force={(state) => (state === "default" ? undefined : state)}
        cell={(render) => (
          <Marker className="w-fit" render={render === "link" ? <a href="#marker" /> : <button type="button" />}>
            <MarkerIcon>
              <SearchIcon />
            </MarkerIcon>
            <MarkerContent>Explored 4 files</MarkerContent>
          </Marker>
        )}
      />
      <Marker role="status">
        <MarkerIcon>
          <LoaderCircleIcon className="animate-spin" />
        </MarkerIcon>
        <MarkerContent>Olivia is typing…</MarkerContent>
      </Marker>
    </div>
  ),
}
