import type { Meta, StoryObj } from "@storybook/react-vite"
import { FileCodeIcon } from "lucide-react"

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "../../../registry/base/code-block/code-block"
import { useHighlightedCode } from "../../../registry/base/use-highlighted-code/use-highlighted-code"
import { figmaUrl, Grid } from "./grid"

const output = "Database reset successful\nApplied 2 migrations"
const route = `import { streamText } from "ai"

export async function POST(request: Request) {
  const { messages } = await request.json()

  const result = streamText({
    model: "anthropic/claude-sonnet-4.5",
    system: "You are a helpful assistant. Answer in one short paragraph.",
    messages,
  })

  return result.toUIMessageStreamResponse()
}`

type Args = {
  size: "default" | "sm"
  variant: "default" | "destructive"
  showHeader: boolean
  showCopy: boolean
  showFooter: boolean
  lineNumbers: boolean
  wrap: boolean
  code: string
}

function Example({ size, variant, showHeader, showCopy, showFooter, lineNumbers, wrap, code }: Args) {
  return (
    <div className="w-96">
      <CodeBlock size={size} variant={variant}>
        {showHeader && (
          <CodeBlockHeader>
            <CodeBlockTitle>
              <FileCodeIcon />
              mode-toggle.tsx
            </CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={code} />
            </CodeBlockActions>
          </CodeBlockHeader>
        )}
        {showCopy && (
          <CodeBlockActions>
            <CodeBlockCopyButton value={code} variant="outline" />
          </CodeBlockActions>
        )}
        <CodeBlockContent lineNumbers={lineNumbers} wrap={wrap}>
          {code}
        </CodeBlockContent>
        {showFooter && <CodeBlockFooter>Exited with code 0</CodeBlockFooter>}
      </CodeBlock>
    </div>
  )
}

const meta = {
  title: "Components/Code Block",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2707:2595") },
    pseudo: {
      hover: ['[data-force="hover"] [data-slot="code-block"]'],
      focusVisible: ['[data-force="focus-visible"] [data-slot="code-block-content"]'],
    },
    docs: {
      description: {
        component: `The Code block from the Figma kit (Code blocks page: CodeBlock 2707:2595, CodeBlock.Line 2707:2362): shadcn's Code Block on background-tertiary, without a border. \`useHighlightedCode\` adds syntax colours with Shiki and installs with it. Install with \`npx shadcn add kaungu/Wright/code-block\`. [Open in Figma](${figmaUrl("2707:2595")})`,
      },
    },
  },
  args: {
    size: "default",
    variant: "default",
    showHeader: false,
    showCopy: false,
    showFooter: false,
    lineNumbers: false,
    wrap: false,
    code: output,
  },
  argTypes: {
    size: { control: "inline-radio", options: ["default", "sm"], description: "Figma Size" },
    variant: { control: "inline-radio", options: ["default", "destructive"], description: "Figma Variant" },
    showHeader: { description: "Figma Show header" },
    showCopy: { description: "Figma Show floating copy. It appears on hover and keyboard focus" },
    showFooter: { description: "Figma Show footer" },
    lineNumbers: { description: "Figma Content: lines" },
    code: { control: "text" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Variants: Story = {
  render: (args) => (
    <Grid
      rowLabel="Size"
      rows={["default", "sm"] as const}
      columnLabel="Variant"
      columns={["default", "destructive"] as const}
      cell={(size, variant) => <Example {...args} size={size} variant={variant} />}
    />
  ),
}

/** The header with a copy button, the floating copy button (shown on hover) and the footer. */
export const Parts: Story = {
  render: (args) => (
    <Grid
      rowLabel="Size"
      rows={["default", "sm"] as const}
      columnLabel="Part"
      columns={["Header and footer", "Floating copy", "Focus"] as const}
      force={(part) => (part === "Floating copy" ? "hover" : part === "Focus" ? "focus-visible" : undefined)}
      cell={(size, part) => (
        <Example
          {...args}
          size={size}
          showHeader={part === "Header and footer"}
          showFooter={part === "Header and footer"}
          showCopy={part === "Floating copy"}
        />
      )}
    />
  ),
}

/** CodeBlock.Line: plain, highlighted, added and removed. */
export const Lines: Story = {
  render: () => (
    <div className="w-96">
      <CodeBlock>
        <CodeBlockContent lineNumbers>
          <CodeBlockLine>{"import { Moon } from \"lucide-react\""}</CodeBlockLine>
          <CodeBlockLine variant="highlighted">{"const { setTheme } = useTheme()"}</CodeBlockLine>
          <CodeBlockLine variant="removed">{'<ThemeProvider defaultTheme="light">'}</CodeBlockLine>
          <CodeBlockLine variant="added">{'<ThemeProvider defaultTheme="system">'}</CodeBlockLine>
        </CodeBlockContent>
      </CodeBlock>
    </div>
  ),
}

function HighlightedExample() {
  const lines = useHighlightedCode(route, "ts")
  return (
    <div className="w-full max-w-lg">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>
            <FileCodeIcon />
            app/api/chat/route.ts
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={route} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>
          {lines.map((line, index) => (
            <CodeBlockLine key={index} variant={index >= 5 && index <= 9 ? "highlighted" : "default"}>
              {line}
            </CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </div>
  )
}

/** shadcn's example: a chat route with syntax colours from useHighlightedCode. */
export const Highlighted: Story = {
  render: () => <HighlightedExample />,
}
