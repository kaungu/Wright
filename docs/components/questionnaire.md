# Questionnaire

The questions an agent asks before it starts, one at a time, from the Figma kit (Questionnaires page: Questionnaire [`2711:2654`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2711-2654), Questionnaire.Choice [`2708:2864`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2708-2864)).

```bash
npx shadcn add kaungu/Wright/questionnaire
```

```tsx
<Questionnaire items={items} shortcuts="letters" onSubmit={onSubmit}>
  <QuestionnaireProgress />
  <QuestionnaireItem name="direction" required>
    <QuestionnaireTitle>What should the agent build next?</QuestionnaireTitle>
    <QuestionnaireDescription>Choose a direction.</QuestionnaireDescription>
    <QuestionnaireChoices>
      <QuestionnaireChoice value="approvals">
        Approval checkpoints
        <QuestionnaireChoiceDescription>Ask before sensitive actions.</QuestionnaireChoiceDescription>
      </QuestionnaireChoice>
    </QuestionnaireChoices>
    <QuestionnaireError />
  </QuestionnaireItem>
  <QuestionnaireActions>
    <QuestionnairePrevious />
    <QuestionnaireSkip />
    <QuestionnaireNext />
    <QuestionnaireSubmit />
  </QuestionnaireActions>
</Questionnaire>
```

| Figma | Code |
|---|---|
| Answer one choice, several | `multiple` on `QuestionnaireItem` |
| Answer written | `<QuestionnaireInput render={(props) => <textarea {...props} />} />` |
| Show progress, Show skip | `QuestionnaireProgress`, `QuestionnaireSkip` (shows on questions that aren't `required`) |
| Questionnaire.Choice Checked, State | From the browser; `defaultChecked` and `disabled` set them |
| Show shortcut | `shortcuts="letters"` or `"numbers"` on `Questionnaire` |

It is a real form: read the answers from `FormData` in `onSubmit`. Buttons are 44 tall on phones and 36 from 640 up. Upstream's written answer is a one-line input; `QuestionnaireInput` keeps that as the default and takes a text area for Figma's written answer.
