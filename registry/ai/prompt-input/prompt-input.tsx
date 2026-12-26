"use client"

// Prompt Input from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Prompt input page (PromptInput 2712:3779).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/prompt-input-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   PromptInput   a form around an Input group; it holds the text and clears it after sending
//   textarea      Enter sends, Shift and Enter starts a new line
//   toolbar       X Small pills on the left, PromptInputActions on the right with a square Send button
//   border        border-opaque (Input group: border-secondary)
//   disabled      the whole box at 50%, so its buttons don't fade a second time
import * as React from "react"
import { ArrowUpIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { FancyButton } from "@/components/ui/fancy-button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupTextarea,
} from "@/components/ui/input-group"

const PromptInputContext = React.createContext<{
  text: string
  setText: (text: string) => void
  disabled: boolean
} | null>(null)

function usePromptInput() {
  const context = React.useContext(PromptInputContext)
  if (!context) {
    throw new Error("Prompt input parts must be used within <PromptInput>")
  }
  return context
}

function PromptInput({
  value,
  defaultValue = "",
  onValueChange,
  onSubmit,
  disabled = false,
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<"form">,
  "value" | "defaultValue" | "onSubmit"
> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Called with the text. The box clears itself afterwards. */
  onSubmit?: (value: string) => void
  disabled?: boolean
}) {
  const [ownText, setOwnText] = React.useState(defaultValue)
  const text = value ?? ownText

  function setText(nextText: string) {
    setOwnText(nextText)
    onValueChange?.(nextText)
  }

  return (
    <PromptInputContext.Provider value={{ text, setText, disabled }}>
      <form
        data-slot="prompt-input"
        className={cn("w-full", className)}
        onSubmit={(event) => {
          event.preventDefault()
          if (disabled || !text.trim()) {
            return
          }
          onSubmit?.(text)
          setText("")
        }}
        {...props}
      >
        <InputGroup
          data-disabled={disabled}
          className="border-border data-[disabled=true]:opacity-50 data-[disabled=true]:[&_button:not([type=submit])]:opacity-100"
        >
          {children}
        </InputGroup>
      </form>
    </PromptInputContext.Provider>
  )
}

/** Files waiting to be sent, above the text. Use Attachment size sm. */
function PromptInputAttachments({
  className,
  ...props
}: React.ComponentProps<typeof InputGroupAddon>) {
  return (
    <InputGroupAddon
      align="block-start"
      className={cn("flex-wrap gap-2 px-3 pt-3 pb-0", className)}
      {...props}
    />
  )
}

function PromptInputTextarea({
  className,
  onChange,
  onKeyDown,
  "aria-label": ariaLabel = "Message",
  ...props
}: Omit<
  React.ComponentProps<typeof InputGroupTextarea>,
  "value" | "defaultValue"
>) {
  const { text, setText, disabled } = usePromptInput()

  return (
    <InputGroupTextarea
      aria-label={ariaLabel}
      value={text}
      disabled={disabled}
      className={cn("max-h-64 min-h-16 p-3 disabled:opacity-100", className)}
      onChange={(event) => {
        onChange?.(event)
        setText(event.target.value)
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        // While an input method is composing, Enter picks a word instead of sending.
        if (
          event.key === "Enter" &&
          !event.shiftKey &&
          !event.nativeEvent.isComposing &&
          !event.defaultPrevented
        ) {
          event.preventDefault()
          event.currentTarget.form?.requestSubmit()
        }
      }}
      {...props}
    />
  )
}

function PromptInputToolbar({
  className,
  ...props
}: React.ComponentProps<typeof InputGroupAddon>) {
  return (
    <InputGroupAddon
      align="block-end"
      className={cn(
        "gap-2 px-3 pt-0 pb-3 group-data-[disabled=true]/input-group:opacity-100",
        className
      )}
      {...props}
    />
  )
}

/** The right side of the toolbar: Model selector and Send. */
function PromptInputActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="prompt-input-actions"
      className={cn("ml-auto flex min-w-0 items-center gap-2", className)}
      {...props}
    />
  )
}

/** A round button such as Add files. Give it an aria-label. */
function PromptInputButton({
  variant = "outline",
  size = "icon-xs",
  shape = "pill",
  disabled,
  ...props
}: React.ComponentProps<typeof FancyButton>) {
  const prompt = usePromptInput()

  return (
    <FancyButton
      variant={variant}
      size={size}
      shape={shape}
      disabled={disabled ?? prompt.disabled}
      {...props}
    />
  )
}

function PromptInputSubmit({
  size = "icon-xs",
  disabled,
  children,
  "aria-label": ariaLabel = "Send",
  ...props
}: React.ComponentProps<typeof FancyButton>) {
  const prompt = usePromptInput()

  return (
    <FancyButton
      type="submit"
      size={size}
      aria-label={ariaLabel}
      disabled={disabled ?? (prompt.disabled || !prompt.text.trim())}
      {...props}
    >
      {children ?? <ArrowUpIcon />}
    </FancyButton>
  )
}

export {
  PromptInput,
  PromptInputAttachments,
  PromptInputTextarea,
  PromptInputToolbar,
  PromptInputActions,
  PromptInputButton,
  PromptInputSubmit,
}
