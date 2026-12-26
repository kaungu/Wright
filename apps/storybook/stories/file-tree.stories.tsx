import type { Meta, StoryObj } from "@storybook/react-vite"

import { FileTree, FileTreeFile, FileTreeFolder } from "../../../registry/ai/file-tree/file-tree"
import { figmaUrl, Grid } from "./grid"

const types = ["file", "folder", "folder open"] as const
const states = ["default", "hover", "selected", "focus-visible"] as const

const meta = {
  title: "AI elements/File tree",
  component: FileTree,
  parameters: {
    design: { type: "figma", url: figmaUrl("2712:3063") },
    pseudo: {
      hover: ['[data-force="hover"] button'],
      focusVisible: ['[data-force="focus-visible"] button'],
    },
    docs: {
      description: {
        component: `The FileTree from the Figma kit (File tree page: FileTree 2712:3063, FileTree.Item 2712:2866, FileTree.Folder 2712:2936): folders and files to pick from. Install with \`npx shadcn add kaungu/Wright/file-tree\`. [Open in Figma](${figmaUrl("2712:3063")})`,
      },
    },
  },
  args: {},
} satisfies Meta<typeof FileTree>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: () => (
    <FileTree defaultValue="components/ui/button.tsx" className="w-80 max-w-full">
      <FileTreeFolder name="app" defaultOpen>
        <FileTreeFile value="app/layout.tsx" />
        <FileTreeFile value="app/page.tsx" />
      </FileTreeFolder>
      <FileTreeFolder name="components" defaultOpen>
        <FileTreeFolder name="ui" defaultOpen>
          <FileTreeFile value="components/ui/button.tsx" />
        </FileTreeFolder>
        <FileTreeFile value="components/login-form.tsx" />
      </FileTreeFolder>
    </FileTree>
  ),
}

/** FileTree.Item: every Type in every State. Only a file can be selected. */
export const States: Story = {
  render: () => (
    <Grid
      rowLabel="Type"
      rows={types}
      columnLabel="State"
      columns={states}
      force={(state) => (state === "hover" || state === "focus-visible" ? state : undefined)}
      cell={(type, state) => {
        if (type !== "file" && state === "selected") return null
        return (
          <FileTree value={state === "selected" ? "button.tsx" : ""} className="w-48">
            {type === "file" ? (
              <FileTreeFile value="button.tsx" />
            ) : (
              <FileTreeFolder name="components" open={type === "folder open"} />
            )}
          </FileTree>
        )
      }}
    />
  ),
}
