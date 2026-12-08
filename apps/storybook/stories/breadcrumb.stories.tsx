import type { Meta, StoryObj } from "@storybook/react-vite"
import { SlashIcon } from "lucide-react"

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../../registry/base/breadcrumb/breadcrumb"
import { figmaUrl } from "./grid"

const meta = {
  title: "Components/Breadcrumb",
  component: Breadcrumb,
  parameters: {
    design: { type: "figma", url: figmaUrl("2114:1052") },
    docs: {
      description: {
        component: `shadcn's Breadcrumb with Wright's Label/Small text (Breadcrumbs page, set 2114:1052). Links are content-secondary and turn content-primary on hover; the current page is content-primary. Install with \`npx shadcn add kaungu/Wright/breadcrumb\`. [Open in Figma](${figmaUrl("2114:1052")})`,
      },
    },
  },
} satisfies Meta<typeof Breadcrumb>

export default meta
type Story = StoryObj<typeof meta>

type PlaygroundArgs = { showEllipsis: boolean; showItem3: boolean }

/** Figma's booleans: Show ellipsis collapses the middle, Show item 3 adds a crumb. Hover a link for its hover state. */
export const Playground: StoryObj<PlaygroundArgs> = {
  args: { showEllipsis: false, showItem3: false },
  render: ({ showEllipsis, showItem3 }) => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        {showEllipsis && (
          <>
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </>
        )}
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        {showItem3 && (
          <>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Navigation</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </>
        )}
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
}

/** Link states (Figma's Breadcrumb.Link State) and a custom separator. */
export const States: Story = {
  parameters: { pseudo: { hover: ['[data-force="hover"] [data-slot="breadcrumb-link"]'] } },
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex gap-10">
        <div className="flex flex-col gap-2">
          <span className="text-label-xs text-muted-foreground">Default</span>
          <BreadcrumbLink href="#">Components</BreadcrumbLink>
        </div>
        <div className="flex flex-col gap-2" data-force="hover">
          <span className="text-label-xs text-muted-foreground">Hover</span>
          <BreadcrumbLink href="#">Components</BreadcrumbLink>
        </div>
      </div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <SlashIcon />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>Slash separator</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  ),
}
