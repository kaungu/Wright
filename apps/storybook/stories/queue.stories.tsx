import type { Meta, StoryObj } from "@storybook/react-vite"

import { Queue, QueueGroup, QueueItem } from "../../../registry/ai/queue/queue"
import { figmaUrl } from "./grid"

const meta = {
  title: "AI elements/Queue",
  component: Queue,
  parameters: {
    design: { type: "figma", url: figmaUrl("2711:3848") },
    docs: {
      description: {
        component: `The Queue from the Figma kit (Queue page: Queue 2711:3848, Queue.Group 2711:3746): an agent's to-do list, split into what's left and what's completed. Install with \`npx shadcn add kaungu/Wright/queue\`. [Open in Figma](${figmaUrl("2711:3848")})`,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
  args: {},
} satisfies Meta<typeof Queue>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: () => (
    <Queue>
      <QueueGroup count={3}>
        <QueueItem status="in-progress" title="Read the theme from a cookie" />
        <QueueItem title="Add a toggle to the settings page" />
        <QueueItem title="Check contrast on the charts" />
      </QueueGroup>
      <QueueGroup status="completed" count={1}>
        <QueueItem status="completed" title="Add a dark variant to the theme tokens" />
      </QueueGroup>
    </Queue>
  ),
}

/** shadcn's example with descriptions: an item with something to say opens. */
export const Descriptions: Story = {
  render: () => (
    <Queue>
      <QueueGroup count={3}>
        <QueueItem title="Fix the focus ring on the select trigger" defaultOpen>
          It is clipped by overflow-hidden on the field.
        </QueueItem>
        <QueueItem title="Update the registry snapshots" />
        <QueueItem title="Add tests for the combobox">Typing, clearing and keyboard selection.</QueueItem>
      </QueueGroup>
      <QueueGroup status="completed" count={2} defaultOpen={false}>
        <QueueItem status="completed" title="Write the migration guide">
          Cover the renamed props and the new data attributes.
        </QueueItem>
        <QueueItem status="completed" title="Add a changeset" />
      </QueueGroup>
    </Queue>
  ),
}
