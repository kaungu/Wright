import { type ComponentProps, useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { FileTextIcon, PlusIcon, XIcon } from "lucide-react"

import { ModelSelector } from "../../../registry/ai/model-selector/model-selector"
import {
  PromptInput,
  PromptInputActions,
  PromptInputAttachments,
  PromptInputButton,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
} from "../../../registry/ai/prompt-input/prompt-input"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentMedia,
  AttachmentTitle,
} from "../../../registry/base/attachment/attachment"
import { figmaUrl, Grid } from "./grid"

const models = [
  {
    label: "OpenAI",
    options: [
      { value: "gpt-5", label: "GPT-5" },
      { value: "gpt-5-mini", label: "GPT-5 mini" },
    ],
  },
  {
    label: "Anthropic",
    options: [
      { value: "claude-sonnet-4-5", label: "Claude Sonnet 4.5" },
      { value: "claude-haiku-4-5", label: "Claude Haiku 4.5" },
    ],
  },
]
const efforts = [
  {
    label: "Effort",
    options: [
      { value: "low", label: "Low" },
      { value: "medium", label: "Medium" },
      { value: "high", label: "High" },
    ],
  },
]

function Example({
  files = [],
  onRemove,
  ...props
}: ComponentProps<typeof PromptInput> & { files?: string[]; onRemove?: (file: string) => void }) {
  return (
    <PromptInput {...props}>
      {files.length > 0 && (
        <PromptInputAttachments>
          {files.map((file) => (
            <Attachment key={file} size="sm">
              <AttachmentMedia>
                <FileTextIcon />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>{file}</AttachmentTitle>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction aria-label={`Remove ${file}`} onClick={() => onRemove?.(file)}>
                  <XIcon />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
          ))}
        </PromptInputAttachments>
      )}
      <PromptInputTextarea placeholder="Ask the agent to change your code..." />
      <PromptInputToolbar>
        <PromptInputButton aria-label="Add files">
          <PlusIcon />
        </PromptInputButton>
        <PromptInputActions>
          <ModelSelector groups={models} defaultValue="gpt-5" disabled={props.disabled} />
          <ModelSelector groups={efforts} defaultValue="medium" label="Effort" disabled={props.disabled} />
          <PromptInputSubmit />
        </PromptInputActions>
      </PromptInputToolbar>
    </PromptInput>
  )
}

const states = ["empty", "focus-visible", "filled", "disabled"] as const

const meta = {
  title: "AI elements/Prompt input",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2712:3779") },
    pseudo: { focusVisible: ['[data-force="focus-visible"] textarea'] },
    docs: {
      description: {
        component: `The PromptInput from the Figma kit (Prompt input page, 2712:3779): where a person writes to an agent. Enter sends, Shift and Enter starts a new line, and Send is off until there is text. Install with \`npx shadcn add kaungu/Wright/prompt-input\`. [Open in Figma](${figmaUrl("2712:3779")})`,
      },
    },
  },
  decorators: [
    (Story, { name }) =>
      name === "States" ? (
        <Story />
      ) : (
        <div className="w-lg max-w-full">
          <Story />
        </div>
      ),
  ],
  args: { defaultValue: "", disabled: false },
  argTypes: {
    defaultValue: { control: "text" },
    children: { control: false },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const States: Story = {
  render: () => (
    <Grid
      rowLabel="State"
      rows={states}
      columnLabel=""
      columns={[" "] as const}
      cell={(state) => (
        <div className="w-lg" data-force={state === "focus-visible" ? state : undefined}>
          <Example
            defaultValue={state === "filled" ? "Add a dark mode toggle to the settings page." : ""}
            disabled={state === "disabled"}
          />
        </div>
      )}
    />
  ),
}

/** Figma Show attachments. */
export const WithAttachments: Story = {
  render: function Render(args) {
    const [files, setFiles] = useState(["settings-brief.pdf", "toggle.fig"])
    return (
      <Example {...args} files={files} onRemove={(file) => setFiles(files.filter((other) => other !== file))} />
    )
  },
}
