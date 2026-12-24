import type { Meta, StoryObj } from "@storybook/react-vite"
import { CircleAlertIcon, FileTextIcon, LoaderCircleIcon, XIcon } from "lucide-react"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "../../../registry/base/attachment/attachment"
import { figmaUrl, Grid } from "./grid"

const states = ["idle", "uploading", "processing", "error", "done"] as const
const sizes = ["default", "sm", "xs"] as const
type State = (typeof states)[number]
type Args = {
  size: (typeof sizes)[number]
  orientation: "horizontal" | "vertical"
  state: State
  title: string
  description?: string
  image?: string
  showRemove: boolean
}

const descriptions: Record<State, string> = {
  idle: "Ready to upload",
  uploading: "Uploading · 64%",
  processing: "Processing",
  error: "Upload failed",
  done: "PDF · 820 KB",
}

// A drawn picture, so the stories need no network.
const picture = (from: string, to: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="208" height="208"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="208" height="208" fill="url(#g)"/></svg>`
  )}`

function Example({ size, orientation, state, title, description, image, showRemove }: Args) {
  const vertical = orientation === "vertical"
  return (
    <Attachment size={size} orientation={orientation} state={state}>
      <AttachmentMedia variant={image ? "image" : "icon"}>
        {image ? (
          <img src={image} alt="" />
        ) : state === "uploading" || state === "processing" ? (
          <LoaderCircleIcon className="animate-spin" />
        ) : state === "error" ? (
          <CircleAlertIcon />
        ) : (
          <FileTextIcon />
        )}
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>{title}</AttachmentTitle>
        <AttachmentDescription>{description || descriptions[state]}</AttachmentDescription>
      </AttachmentContent>
      {showRemove && (
        <AttachmentActions>
          <AttachmentAction
            aria-label={`Remove ${title}`}
            variant={vertical ? "secondary" : "ghost"}
            shape={vertical ? "pill" : "rectangle"}
          >
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      )}
    </Attachment>
  )
}

const meta = {
  title: "Components/Attachment",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2707:3238") },
    pseudo: { focusVisible: ['[data-force="focus-visible"] button'], hover: ['[data-force="hover"] [data-slot="attachment"]'] },
    docs: {
      description: {
        component: `The Attachment from the Figma kit (Attachments page: Attachment 2707:3238, Attachment.Media 2707:2706, Attachment.Group 2707:3336): shadcn's Attachment in Wright's tokens, for files and images in a message or a prompt. Install with \`npx shadcn add kaungu/Wright/attachment\`. [Open in Figma](${figmaUrl("2707:3238")})`,
      },
    },
  },
  args: { size: "default", orientation: "horizontal", state: "done", title: "report.pdf", description: "", showRemove: true },
  argTypes: {
    size: { control: "inline-radio", options: sizes, description: "Figma Size" },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"], description: "Figma Orientation" },
    state: { control: "inline-radio", options: states, description: "Figma State" },
    showRemove: { description: "Figma Show remove" },
    image: { control: false },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Horizontal: Story = {
  render: (args) => (
    <Grid
      rowLabel="Size"
      rows={sizes}
      columnLabel="State"
      columns={states}
      cell={(size, state) => <Example {...args} size={size} state={state} />}
    />
  ),
}

export const Vertical: Story = {
  render: (args) => (
    <Grid
      rowLabel="Size"
      rows={sizes}
      columnLabel="State"
      columns={states}
      cell={(size, state) => <Example {...args} orientation="vertical" size={size} state={state} />}
    />
  ),
}

/** Images in a group that scrolls sideways and fades at the edges. */
export const Group: Story = {
  render: (args) => (
    <div className="w-88">
      <AttachmentGroup>
        {[
          ["workspace.png", "PNG · 820 KB", "#8ec5fc", "#e0c3fc"],
          ["desk-reference.jpg", "JPG · 1.1 MB", "#fbc2eb", "#a6c1ee"],
          ["office-reference.jpg", "JPG · 940 KB", "#d4fc79", "#96e6a1"],
        ].map(([title, description, from, to]) => (
          <Example
            key={title}
            {...args}
            orientation="vertical"
            title={title}
            description={description}
            image={picture(from, to)}
            showRemove={false}
          />
        ))}
      </AttachmentGroup>
    </div>
  ),
}

/** AttachmentTrigger covers the card, so the whole attachment opens the file. */
export const Clickable: Story = {
  render: () => (
    <Grid
      rowLabel="Trigger"
      rows={["button"] as const}
      columnLabel="State"
      columns={["default", "hover", "focus-visible"] as const}
      force={(state) => (state === "default" ? undefined : state)}
      cell={() => (
        <Attachment>
          <AttachmentTrigger aria-label="Open report.pdf" />
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>report.pdf</AttachmentTitle>
            <AttachmentDescription>PDF · 820 KB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      )}
    />
  ),
}
