# AI components

Patterns that only make sense when an AI is talking. They match shadcn's AI Elements in Wright's look and are built from the base components (Trace, Code block, Message, Bubble, Marker).

shadcn ships its AI Elements as examples to copy. Wright packs each one as a component with the names and props of the Figma kit. None of them needs an AI SDK: they take plain props, so they work with any backend.

For an AI conversation, use these. For people talking to people, use the base components only.

| Component | What it is |
|---|---|
| [`ai-message/`](ai-message) | One message in a chat with an agent: plain content for the agent, a muted bubble for the person, pending states and round actions. Installable as `ai-message`. [Docs](../../docs/components/ai-message.md) |
| [`chain-of-thought/`](chain-of-thought) | The steps an agent took to reach an answer, open while it works. Installable as `chain-of-thought`. [Docs](../../docs/components/chain-of-thought.md) |
| [`chat/`](chat) | The whole chat: header, a thread that follows the reply, an empty state and a composer. Installable as `chat`. [Docs](../../docs/components/chat.md) |
| [`checkpoint/`](checkpoint) | A point in a chat to go back to, with a Restore pill. Installable as `checkpoint`. [Docs](../../docs/components/checkpoint.md) |
| [`confirmation/`](confirmation) | Asks before something runs, then turns into one line. Installable as `confirmation`. [Docs](../../docs/components/confirmation.md) |
| [`context/`](context) | How full the model's context is, with a hover card. Installable as `context`. [Docs](../../docs/components/context.md) |
| [`file-tree/`](file-tree) | Folders and files to pick from. Installable as `file-tree`. [Docs](../../docs/components/file-tree.md) |
| [`inline-citation/`](inline-citation) | A source inside a sentence: a pill that links to the page, with a hover card. Installable as `inline-citation`. [Docs](../../docs/components/inline-citation.md) |
| [`model-selector/`](model-selector) | Picks a model or an effort level from a menu. Installable as `model-selector`. [Docs](../../docs/components/model-selector.md) |
| [`plan/`](plan) | What an agent is going to do, and how much is done. Installable as `plan`. [Docs](../../docs/components/plan.md) |
| [`prompt-input/`](prompt-input) | Where a person writes: text, attachments, tools and Send. Installable as `prompt-input`. [Docs](../../docs/components/prompt-input.md) |
| [`queue/`](queue) | An agent's to-do list, split into to do and completed. Installable as `queue`. [Docs](../../docs/components/queue.md) |
| [`reasoning/`](reasoning) | What a model thought before it answered. Installable as `reasoning`. [Docs](../../docs/components/reasoning.md) |
| [`sources/`](sources) | The pages an answer used. Installable as `sources`. [Docs](../../docs/components/sources.md) |
| [`stack-trace/`](stack-trace) | An error and where it came from, read from its stack. Installable as `stack-trace`. [Docs](../../docs/components/stack-trace.md) |
| [`subagent/`](subagent) | Another agent's work and its report. Installable as `subagent`. [Docs](../../docs/components/subagent.md) |
| [`suggestion/`](suggestion) | Prompts a person can send with one click. Installable as `suggestion`. [Docs](../../docs/components/suggestion.md) |
| [`task/`](task) | One piece of an agent's work, step by step. Installable as `task`. [Docs](../../docs/components/task.md) |
| [`terminal/`](terminal) | A command and its output. Installable as `terminal`. [Docs](../../docs/components/terminal.md) |
| [`test-results/`](test-results) | A test run: totals, files, tests and errors. Installable as `test-results`. [Docs](../../docs/components/test-results.md) |
| [`tool/`](tool) | One tool call and what it returned. Installable as `tool`. [Docs](../../docs/components/tool.md) |

## Adding one

- Keep the Figma names for the component and its props (Status, Open, Title), and say in the file's header what upstream example it comes from.
- Take plain props and children, never an AI SDK's message type.
- A line that opens uses Trace. If it has a running status, it opens by itself while it runs, until the person opens or closes it.
