import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  ArrowUpRightIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  GlobeIcon,
  LoaderCircleIcon,
  TerminalIcon,
} from "lucide-react"

import { CodeBlock, CodeBlockContent } from "../../../registry/base/code-block/code-block"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "../../../registry/base/trace/trace"
import { figmaUrl, Grid } from "./grid"

const statuses = ["done", "running", "error", "pending"] as const
type Status = (typeof statuses)[number]
const icons = {
  done: <CircleCheckIcon />,
  running: <LoaderCircleIcon className="animate-spin" />,
  error: <CircleAlertIcon />,
  pending: <CircleDashedIcon />,
}
const titles = {
  done: "Ran git status --short",
  running: "Running git status --short",
  error: "Failed to run git status --short",
  pending: "Run git status --short",
}

type Args = { status: Status; title: string; showIcon: boolean; description: string; showLinkArrow: boolean }

function Line({ status, title, showIcon, description, showLinkArrow }: Partial<Args> & { status: Status }) {
  return (
    <TraceLine status={status === "done" ? undefined : status}>
      {showIcon !== false && <TraceIcon>{icons[status]}</TraceIcon>}
      <TraceTitle>{title ?? titles[status]}</TraceTitle>
      {description && <TraceDescription>{description}</TraceDescription>}
      {showLinkArrow && (
        <TraceIcon>
          <ArrowUpRightIcon />
        </TraceIcon>
      )}
    </TraceLine>
  )
}

const meta = {
  title: "Components/Trace",
  component: Line,
  parameters: {
    design: { type: "figma", url: figmaUrl("2706:2358") },
    pseudo: {
      hover: ['[data-force="hover"] button', '[data-force="hover"] a'],
      focusVisible: ['[data-force="focus-visible"] button', '[data-force="focus-visible"] a'],
    },
    docs: {
      description: {
        component: `The Trace from the Figma kit (Trace page: Trace.Line 2704:2365, Trace.Trigger 2704:2489, Trace.Content 2706:2251): shadcn's Trace in Wright's tokens. It lists what an agent did, one line per step. A step is plain, a link, or opens to show its detail. Install with \`npx shadcn add kaungu/Wright/trace\`. [Open in Figma](${figmaUrl("2706:2358")})`,
      },
    },
  },
  args: { status: "done", title: "Ran git status --short", showIcon: true, description: "", showLinkArrow: false },
  argTypes: {
    status: { control: "inline-radio", options: statuses, description: "Figma Status. done is no status in code" },
    title: { description: "Figma Title" },
    showIcon: { description: "Figma Show icon" },
    description: { description: "Figma Show description and its text, such as 12s" },
    showLinkArrow: { description: "Figma Show link arrow" },
  },
} satisfies Meta<typeof Line>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** Trace.Line: every Status, at rest and hovered as a link. */
export const Lines: Story = {
  render: () => (
    <Grid
      rowLabel="Status"
      rows={statuses}
      columnLabel="State"
      columns={["default", "hover"] as const}
      force={(state) => (state === "hover" ? "hover" : undefined)}
      cell={(status, state) =>
        state === "hover" ? (
          <a href="#trace">
            <Line status={status} />
          </a>
        ) : (
          <Line status={status} />
        )
      }
    />
  ),
}

/** Trace.Trigger: closed and open, in each state. */
export const Triggers: Story = {
  render: () => (
    <Grid
      rowLabel="Open"
      rows={["false", "true"] as const}
      columnLabel="State"
      columns={["default", "hover", "focus-visible"] as const}
      force={(state) => (state === "default" ? undefined : state)}
      cell={(open) => (
        <TraceCollapsible open={open === "true"} onOpenChange={() => {}}>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <TerminalIcon />
              </TraceIcon>
              <TraceTitle>Ran git status --short</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
        </TraceCollapsible>
      )}
    />
  ),
}

/** shadcn's example: why does pnpm install fail in CI? Click a line to open or close it. */
export const Example: Story = {
  render: () => (
    <Trace className="max-w-sm">
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <Line status="done" title="Thought for 5s" />
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          CI installs with a frozen lockfile, so the install stops when package.json and pnpm-lock.yaml disagree. I
          should check what the last commit changed, then reproduce the install.
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <Line status="done" title="Ran pnpm --version" />
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <CodeBlock size="sm">
            <CodeBlockContent wrap>10.18.0</CodeBlockContent>
          </CodeBlock>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <Line status="error" title="Failed to run pnpm install --frozen-lockfile" />
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <CodeBlock size="sm" variant="destructive">
            <CodeBlockContent wrap>
              {
                'ERR_PNPM_OUTDATED_LOCKFILE  Cannot install with "frozen-lockfile" because pnpm-lock.yaml is not up to date with package.json'
              }
            </CodeBlockContent>
          </CodeBlock>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <GlobeIcon />
            </TraceIcon>
            <TraceTitle>Used 2 sources</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            <a href="https://pnpm.io/cli/install" target="_blank" rel="noreferrer">
              <Line status="done" title="pnpm install | pnpm.io" showIcon={false} showLinkArrow />
            </a>
            <a href="https://pnpm.io/continuous-integration" target="_blank" rel="noreferrer">
              <Line status="done" title="Continuous Integration | pnpm.io" showIcon={false} showLinkArrow />
            </a>
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  ),
}
