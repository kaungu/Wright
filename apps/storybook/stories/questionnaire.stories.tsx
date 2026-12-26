import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "../../../registry/base/questionnaire/questionnaire"
import { figmaUrl, Grid } from "./grid"

type Choice = { label: string; value: string; description?: string }
type Question = {
  name: string
  title: string
  description: string
  required: boolean
  multiple?: boolean
  choices: Choice[]
  input?: string
}

const questions: Question[] = [
  {
    name: "direction",
    title: "What should the agent build next?",
    description: "Choose a direction or describe another task.",
    required: true,
    choices: [
      { label: "Tool call timeline", value: "tool-calls", description: "Show what the agent ran and what came back." },
      { label: "Approval checkpoints", value: "approvals", description: "Ask before sensitive or destructive actions." },
      { label: "Sub-agent handoffs", value: "handoffs", description: "Make delegated work easier to follow." },
    ],
    input: "Describe another feature…",
  },
  {
    name: "signals",
    title: "What should every progress update include?",
    description: "Select all that apply, or skip this question.",
    required: false,
    multiple: true,
    choices: [
      { label: "Progress", value: "progress" },
      { label: "Decisions", value: "decisions" },
      { label: "Risks", value: "risks" },
      { label: "Next step", value: "next-step" },
    ],
  },
  {
    name: "timing",
    title: "When should work begin?",
    description: "Choose when the agent should begin the work.",
    required: true,
    choices: [
      { label: "Start now", value: "now" },
      { label: "Next development cycle", value: "next-cycle" },
      { label: "Add it to the backlog", value: "backlog" },
    ],
  },
]

type Args = { shortcuts?: "letters" | "numbers"; showProgress: boolean; defaultItem: string }

function Example({ shortcuts, showProgress, defaultItem }: Args) {
  return (
    <Questionnaire
      key={`${shortcuts}${defaultItem}`}
      className="max-w-md"
      defaultItem={defaultItem}
      items={questions}
      shortcuts={shortcuts}
      onSubmit={(event) => event.preventDefault()}
    >
      {showProgress && <QuestionnaireProgress />}
      {questions.map((question) => (
        <QuestionnaireItem
          key={question.name}
          name={question.name}
          multiple={question.multiple}
          required={question.required}
        >
          <QuestionnaireTitle>{question.title}</QuestionnaireTitle>
          <QuestionnaireDescription>{question.description}</QuestionnaireDescription>
          <QuestionnaireChoices>
            {question.choices.map((choice) => (
              <QuestionnaireChoice key={choice.value} value={choice.value}>
                {choice.label}
                {choice.description && (
                  <QuestionnaireChoiceDescription>{choice.description}</QuestionnaireChoiceDescription>
                )}
              </QuestionnaireChoice>
            ))}
            {question.input && <QuestionnaireInput aria-label="Another answer" placeholder={question.input} />}
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
      ))}
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Save plan</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}

const meta = {
  title: "Components/Questionnaire",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2711:2654") },
    pseudo: {
      hover: ['[data-force="hover"] [data-slot="questionnaire-choice"]'],
      focusVisible: ['[data-force="focus-visible"] input'],
    },
    docs: {
      description: {
        component: `The Questionnaire from the Figma kit (Questionnaires page: Questionnaire 2711:2654, Questionnaire.Choice 2708:2864): shadcn's Questionnaire in Wright's tokens, for the questions an agent asks before it starts. Install with \`npx shadcn add kaungu/Wright/questionnaire\`. [Open in Figma](${figmaUrl("2711:2654")})`,
      },
    },
  },
  args: { shortcuts: "letters", showProgress: true, defaultItem: "direction" },
  argTypes: {
    shortcuts: { control: "inline-radio", options: [undefined, "letters", "numbers"], description: "Figma Show shortcut" },
    showProgress: { description: "Figma Show progress" },
    defaultItem: { control: "inline-radio", options: ["direction", "signals", "timing"] },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Answer, then press Next. Next without an answer shows the error. */
export const Playground: Story = {}

/** Questionnaire.Choice: radio and checkbox, chosen or not, in each state. */
export const Choices: Story = {
  render: () => (
    <Grid
      rowLabel="Type, Checked"
      rows={["radio", "radio, checked", "checkbox", "checkbox, checked"] as const}
      columnLabel="State"
      columns={["default", "hover", "focus-visible", "disabled"] as const}
      force={(state) => (state === "hover" || state === "focus-visible" ? state : undefined)}
      cell={(row, state) => (
        <Questionnaire className="w-80" shortcuts="letters" items={[{ name: "a", choices: [{ value: "approvals" }] }]}>
          <QuestionnaireItem name="a" multiple={row.startsWith("checkbox")}>
            <QuestionnaireChoices aria-label="Direction">
              <QuestionnaireChoice
                value="approvals"
                defaultChecked={row.endsWith("checked")}
                disabled={state === "disabled"}
              >
                Approval checkpoints
                <QuestionnaireChoiceDescription>Ask before sensitive actions.</QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
        </Questionnaire>
      )}
    />
  ),
}

/** Several answers, and a Skip button because the question is optional. */
export const Multiple: Story = { args: { defaultItem: "signals" } }

/** A written answer: `render` turns the input into a text area, as Figma's Answer: written. */
export const Written: Story = {
  render: () => (
    <Questionnaire className="max-w-md" items={[{ name: "brief", required: true }]}>
      <QuestionnaireItem name="brief" required>
        <QuestionnaireTitle>What should the agent know first?</QuestionnaireTitle>
        <QuestionnaireDescription>A sentence or two is enough.</QuestionnaireDescription>
        <QuestionnaireInput
          aria-label="Your answer"
          placeholder="Describe the task…"
          render={(props) => <textarea {...(props as React.ComponentProps<"textarea">)} />}
        />
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit>Send</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  ),
}
