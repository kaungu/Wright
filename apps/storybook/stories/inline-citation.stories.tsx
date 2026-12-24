import type { Meta, StoryObj } from "@storybook/react-vite"

import { InlineCitation } from "../../../registry/ai/inline-citation/inline-citation"
import { figmaUrl } from "./grid"

const streaming = {
  href: "https://nextjs.org/docs/app/getting-started/linking-and-navigating#streaming",
  title: "Linking and Navigating",
  description: "How the App Router streams a route to the browser.",
}

const meta = {
  title: "AI elements/Inline citation",
  component: InlineCitation,
  parameters: {
    design: { type: "figma", url: figmaUrl("2712:3202") },
    docs: {
      description: {
        component: `The InlineCitation from the Figma kit (Inline citation page: InlineCitation 2712:3202, InlineCitation.Source 2712:3118): a source inside a sentence. Hover or focus it to read about the page, press it to open the page. Install with \`npx shadcn add kaungu/Wright/inline-citation\`. [Open in Figma](${figmaUrl("2712:3202")})`,
      },
    },
  },
  args: streaming,
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    host: { control: "text" },
  },
} satisfies Meta<typeof InlineCitation>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** shadcn's example: a reply with its sources in the text. */
export const Example: Story = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-3 text-paragraph-sm">
      <p>
        Next.js streams a route in chunks, so the page shows up before every request finishes.{" "}
        <InlineCitation {...streaming} />
      </p>
      <p>
        Wrap a slow part of the page in a Suspense boundary and React sends the fallback first. When the data resolves,
        the finished HTML streams into the same response and replaces the fallback, with no extra request from the
        browser.{" "}
        <InlineCitation
          href="https://react.dev/reference/react/Suspense"
          title="<Suspense>"
          description="Display a fallback until its children have finished loading."
        />
      </p>
    </div>
  ),
}
