import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowUpRightIcon, FolderCodeIcon } from "lucide-react"

import { FancyButton } from "@/fancy-button/fancy-button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/empty/empty"

import { figmaUrl } from "./grid"

type Args = {
  variant: "default" | "outline"
  showMedia: boolean
  showDescription: boolean
  showLink: boolean
}

/** shadcn's docs example, as Figma's Empty: No Projects Yet. */
function Example({ variant, showMedia, showDescription, showLink }: Args) {
  return (
    <Empty variant={variant} className="w-160 flex-none">
      <EmptyHeader>
        {showMedia && (
          <EmptyMedia variant="icon">
            <FolderCodeIcon />
          </EmptyMedia>
        )}
        <EmptyTitle>No Projects Yet</EmptyTitle>
        {showDescription && (
          <EmptyDescription>
            You haven&apos;t created any projects yet. Get started by creating your first project.
          </EmptyDescription>
        )}
      </EmptyHeader>
      <EmptyContent className="flex-row justify-center gap-2">
        <FancyButton>Create Project</FancyButton>
        <FancyButton variant="outline">Import Project</FancyButton>
      </EmptyContent>
      {showLink && (
        <FancyButton variant="link" render={<a href="#" />} className="text-muted-foreground" nativeButton={false}>
          Learn More <ArrowUpRightIcon />
        </FancyButton>
      )}
    </Empty>
  )
}

const meta = {
  title: "Components/Empty",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2461:1925") },
    docs: {
      description: {
        component: `The Empty state from the Figma kit (Empty states page: Empty 2461:1925, Empty.Header 2461:1854, Empty.Media 2461:1851): shadcn's Empty with Wright tokens. 48 padding and a 16 gap, a 40 background-tertiary icon tile with a 24 icon, a Label/Large title, a Paragraph/Small description in content-secondary, and a content area for actions. Figma's Variant is a prop: \`variant="outline"\` draws a dashed border-opaque line inside the edge. Install with \`npx shadcn add kaungu/Wright/empty\`. [Open in Figma](${figmaUrl("2461:1925")})`,
      },
    },
  },
  args: { variant: "default", showMedia: true, showDescription: true, showLink: true },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "outline"], description: "Figma Variant" },
    showMedia: { control: "boolean", description: "Figma Empty.Header › Show media" },
    showDescription: { control: "boolean", description: "Figma Empty.Header › Show description" },
    showLink: { control: "boolean", description: "Figma Show link" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** Figma's two Variants. */
export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-8">
      {(["default", "outline"] as const).map((variant) => (
        <div key={variant} className="flex flex-col gap-4">
          <p className="text-label-sm-strong text-foreground">{variant === "default" ? "Default" : "Outline"}</p>
          <Example {...args} variant={variant} />
        </div>
      ))}
    </div>
  ),
}
