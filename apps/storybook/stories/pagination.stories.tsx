import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../../../registry/base/pagination/pagination"
import { figmaUrl } from "./grid"

function Example({ page = 2 }: { page?: number }) {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        {[1, 2, 3].map((n) => (
          <PaginationItem key={n}>
            <PaginationLink href="#" isActive={n === page}>
              {n}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

const meta = {
  title: "Components/Pagination",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2236:1344") },
    docs: {
      description: {
        component: `The Pagination from the Figma kit (Pagination page: Pagination 2236:1344, Link 2236:1200, Previous 2236:1225, Next 2236:1250, Ellipsis 2236:1259): shadcn's Pagination on the Wright Button. Links are ghost Small buttons, the current page is outline. Below the sm breakpoint Previous and Next show only their chevrons (Figma's Breakpoint=base). Install with \`npx shadcn add kaungu/Wright/pagination\` (button comes with it). [Open in Figma](${figmaUrl("2236:1344")})`,
      },
    },
  },
  argTypes: { page: { control: { type: "inline-radio" }, options: [1, 2, 3] } },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Pick the current page with the `page` control. */
export const Playground: Story = { args: { page: 2 } }

/** Figma's Breakpoint=base: a narrow container, so Previous and Next drop their labels (resize the window below 640px). */
export const Narrow: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" } },
  render: () => (
    <div className="w-72">
      <Example />
    </div>
  ),
}
